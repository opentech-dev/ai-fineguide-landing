/**
 * What the MCP tools pages (/mcp/tools/) show besides their words: the actions of the server (registry.json, from the
 * API's catalog) and their usage numbers (the API's daily snapshot, GET /api/core/mcp-usage/data). The image build
 * reads the snapshot from `.mcp-usage.json`, which the Dockerfile ADDs (a new day busts the build cache); locally it is
 * fetched (FINEGUIDE_API) or read from MCP_USAGE_FILE. Unreachable, the pages build saying the numbers are being
 * collected, and the build goes on.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { REGISTRY, actionSlug } from './set.mjs';
import { pseoRecords, type PseoRecord, type SetId } from '../site';

export interface Input { name: string; type: string; required: boolean; description: string; values?: string[]; default?: unknown; min?: number; max?: number }
export interface Action {
  name: string;
  group: string;
  kind: 'read' | 'change' | 'destructive';
  module: string | null;
  method: string | null;
  description: string;
  confirm?: string;
  inputs: Input[];
  builtIn?: boolean;
}
export interface Stat { calls: number | null; fewerThan10: boolean; successPct: number | null; medianMs: number | null }
export interface Usage {
  day: string | null;
  window: { from: string; to: string } | null;
  collectingSince: string;
  updatedAt: string | null;
  scope: string;
  total: Stat;
  groups: Record<string, Stat>;
  actions: Record<string, Stat>;
}
export interface McpRecord extends PseoRecord {
  examples: Array<{ ask: string; does: string }>;
  action?: string;
}

export const ACTIONS = REGISTRY.actions as Record<string, Action>;
export const GROUPS = REGISTRY.groups;
export const TOTAL_ACTIONS: number = REGISTRY.total;
export const CORE: string[] = REGISTRY.core;
export const SET_ID = 'mcp-tools' as SetId;
export const BASE = '/mcp/tools/';
const API = (process.env.FINEGUIDE_API ?? 'https://fineguide.ai').replace(/\/$/, '');

const NONE: Stat = { calls: 0, fewerThan10: false, successPct: null, medianMs: null };
const EMPTY: Usage = { day: null, window: null, collectingSince: '2026-12-10', updatedAt: null, scope: '', total: NONE, groups: {}, actions: {} };

let cache: Promise<Usage> | null = null;
async function load(): Promise<Usage> {
  const file = process.env.MCP_USAGE_FILE || (!process.env.FINEGUIDE_API && existsSync(join(process.cwd(), '.mcp-usage.json')) ? join(process.cwd(), '.mcp-usage.json') : '');
  try {
    let d: Usage;
    if (file) d = JSON.parse(readFileSync(file, 'utf8')) as Usage;
    else {
      const r = await fetch(`${API}/api/core/mcp-usage/data`, { headers: { 'User-Agent': 'fineguide-landing-build' }, signal: AbortSignal.timeout(30_000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      d = (await r.json()) as Usage;
    }
    if (!d || typeof d !== 'object' || !d.groups) throw new Error('not the usage data');
    console.log(`[mcp-tools] usage of ${d.day ?? '(collecting)'} from ${file || API}`);
    return d;
  } catch (e) {
    console.warn(`[mcp-tools] no usage data (${(e as Error).message}): the pages say the numbers are being collected`);
    return EMPTY;
  }
}
export const usage = (): Promise<Usage> => (cache ??= load());

export const statOf = (u: Usage, kind: 'group' | 'action', key: string): Stat => (kind === 'group' ? u.groups[key] : u.actions[key]) ?? NONE;

// ── words for the numbers ────────────────────────────────────────────────────────────────────────────────────────
const n0 = new Intl.NumberFormat('en-US');
export const callsText = (s: Stat): string => (s.fewerThan10 ? 'fewer than 10' : s.calls == null ? '—' : s.calls === 0 ? 'none yet' : `about ${n0.format(s.calls)}`);
export const successText = (s: Stat): string => (s.successPct == null ? '—' : `${s.successPct}%`);
export const medianText = (s: Stat): string => (s.medianMs == null ? '—' : s.medianMs >= 1000 ? `${(s.medianMs / 1000).toFixed(1)} s` : `${s.medianMs} ms`);
/** "10 December 2026". */
export const day = (iso: string): string => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));

/** The sentence under every page's numbers: which days they cover, and from when. */
export function windowText(u: Usage): string {
  if (!u.day || !u.window) return `Fineguide started counting calls to its MCP server on ${day(u.collectingSince)}; the first numbers appear the day after.`;
  const from = u.window.from < u.collectingSince ? u.collectingSince : u.window.from;
  return from === u.window.from ? `The 30 days from ${day(u.window.from)} to ${day(u.window.to)}.` : `The days from ${day(from)}, when counting started, to ${day(u.window.to)}.`;
}

// ── actions and pages ───────────────────────────────────────────────────────────────────────────────────────────
export const KIND_LABEL: Record<Action['kind'], string> = { read: 'Reads only', change: 'Changes data', destructive: 'Removes, or cannot be undone' };
/** The module whose permission an action needs, as the app's roles name it. */
export const MODULE_LABEL: Record<string, string> = { crm: 'CRM', agents: 'Assistants', workflows: 'Workflows', inbox: 'Inbox', voiceqa: 'Voice QA', billing: 'Billing' };
/** The verb a role must allow, by the action's method (the app's PolicyGuard). */
export const verbOf = (a: Action): string => (!a.method ? '' : a.method === 'GET' ? 'read' : a.method === 'DELETE' ? 'delete' : 'write');

export const actionsOf = (group: string): Action[] => (GROUPS.find((g) => g.slug === group)?.actions ?? []).map((n) => ACTIONS[n]).filter(Boolean);
export const groupPath = (group: string): string => `${BASE}${group}/`;
export const actionPath = (a: Action): string => `${BASE}${a.group}/${actionSlug(a.name)}/`;

export async function mcpRecords(): Promise<McpRecord[]> {
  return (await pseoRecords(SET_ID)) as McpRecord[];
}
export const isActionPage = (r: McpRecord): boolean => r.slug.includes('/');
export async function groupPages(): Promise<McpRecord[]> {
  return (await mcpRecords()).filter((r) => !isActionPage(r));
}
export async function actionPages(): Promise<McpRecord[]> {
  return (await mcpRecords()).filter(isActionPage);
}
/** The published page of an action, if it has one. */
export async function pageOfAction(name: string): Promise<McpRecord | undefined> {
  return (await actionPages()).find((r) => r.action === name);
}

/** Each group's name in lists and breadcrumbs, and the area the hub files it under (in this order). */
export const AREAS = ['CRM', 'Invoices and billing plans', 'Workflows', 'AI assistants', 'Email inbox', 'Voice QA (call scoring)', 'Call campaigns', 'Team, account and phone', 'The server’s own tools'];
export const GROUP_INFO: Record<string, { label: string; area: string }> = {
  contacts: { label: 'Contacts', area: 'CRM' },
  companies: { label: 'Companies', area: 'CRM' },
  deals: { label: 'Deals', area: 'CRM' },
  'crm-overview': { label: 'CRM dashboard, deal reports and record search', area: 'CRM' },
  pipelines: { label: 'Pipelines and stages', area: 'CRM' },
  'deal-types-and-reasons': { label: 'Deal types, won and lost reasons, lead sources', area: 'CRM' },
  tasks: { label: 'Tasks', area: 'CRM' },
  'task-boards': { label: 'Task boards, statuses and types', area: 'CRM' },
  comments: { label: 'Comments', area: 'CRM' },
  tags: { label: 'Tags', area: 'CRM' },
  'custom-fields': { label: 'Custom fields', area: 'CRM' },
  duplicates: { label: 'Duplicates and merging', area: 'CRM' },
  invoices: { label: 'Invoices', area: 'Invoices and billing plans' },
  'recurring-billing': { label: 'Billing plans (recurring invoices)', area: 'Invoices and billing plans' },
  workflows: { label: 'Workflows', area: 'Workflows' },
  'workflow-tests': { label: 'Workflow runs and tests', area: 'Workflows' },
  assistants: { label: 'Assistants and their settings', area: 'AI assistants' },
  'assistant-knowledge': { label: 'Assistant knowledge: websites, documents, answers', area: 'AI assistants' },
  'collected-values': { label: 'Collected values', area: 'AI assistants' },
  'custom-actions': { label: 'Custom actions', area: 'AI assistants' },
  conversations: { label: 'Conversations and analytics', area: 'AI assistants' },
  'email-inbox': { label: 'Email threads and replies', area: 'Email inbox' },
  mailboxes: { label: 'Mailboxes, views and rules', area: 'Email inbox' },
  'call-scores': { label: 'Scored calls and the dashboard', area: 'Voice QA (call scoring)' },
  'voice-qa-staff': { label: 'Staff scores', area: 'Voice QA (call scoring)' },
  'voice-qa-clients': { label: 'Callers (clients)', area: 'Voice QA (call scoring)' },
  'voice-qa-departments': { label: 'Departments and scoring rules', area: 'Voice QA (call scoring)' },
  'voice-qa-cases': { label: 'Cases', area: 'Voice QA (call scoring)' },
  campaigns: { label: 'Call campaigns', area: 'Call campaigns' },
  'campaign-results': { label: 'Survey and promotion results', area: 'Call campaigns' },
  segments: { label: 'Segments', area: 'Call campaigns' },
  team: { label: 'Team and access', area: 'Team, account and phone' },
  billing: { label: 'Plan, usage and invoices', area: 'Team, account and phone' },
  'phone-systems': { label: 'Phone systems and setup help', area: 'Team, account and phone' },
  'built-in-tools': { label: 'Action search, action runner and voice benchmark', area: 'The server’s own tools' },
};
export const groupLabel = (g: string): string => GROUP_INFO[g]?.label ?? g;

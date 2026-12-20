// /changes/<company>/index.md — one company's changes as Markdown (src/changes/markdown.ts).
import type { APIRoute, GetStaticPaths } from 'astro';
import { companies, type Company } from '../../../changes/data';
import { companyMarkdown } from '../../../changes/markdown';
import { markdownResponse } from '../../../pseo/markdown';

export const getStaticPaths: GetStaticPaths = () => companies().map((company) => ({ params: { company: company.slug }, props: { company } }));

export const GET: APIRoute = async ({ props }) => markdownResponse(await companyMarkdown((props as { company: Company }).company));

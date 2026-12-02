// Shared by the certificate (CertificateA.tsx) and the pages that show it.
// The same file lives in knovate-web and skillofied-app — change both.

/**
 * The paragraph printed under the course title: what the learner covered.
 * Keyed by the course title (lower case); an exam whose title contains a
 * course title (e.g. "Java Development — Professional") uses that course's.
 * Keep these factual — no durations or claims the platform does not record.
 */
export const COURSE_SUMMARIES: Record<string, string> = {
  'java development':
    'Covered core and advanced Java — object-oriented design, collections, exceptions, streams and concurrency, JDBC and JVM internals — with hands-on assignments and projects.',
  'front-end technologies':
    'Covered HTML, CSS and JavaScript through to modern React, building responsive, accessible, mobile-first web interfaces with hands-on projects.',
  'full stack engineering':
    'Covered building complete web applications — React user interfaces, REST APIs and databases — from design through to deployment.',
  'mastering sql':
    'Covered relational database design and SQL — queries, joins, aggregation, subqueries, indexing and transactions — on real-world datasets.',
  'golang engineering':
    'Covered idiomatic Go — clean project layout, interfaces, error handling, concurrency with goroutines and channels, and building production-ready services.',
  'genai & forward deployed engineering':
    'Covered building production GenAI systems — grounded RAG pipelines, tool-calling agents with safety rails, evaluation, cost control and reliable deployment.',
  'operating systems':
    'Covered how operating systems work — processes, threads and scheduling, concurrency and deadlocks, virtual memory and paging, and file systems.',
  'computer networks':
    'Covered computer networking — subnetting and CIDR, TCP/IP, routing, DNS and HTTP — analysed through real packet captures.',
  'software testing':
    'Covered software quality assurance — test design, manual and automated testing, API testing and defect management across the development lifecycle.',
  'seo fundamentals':
    'Covered search engine optimisation — keyword research, on-page and technical SEO, content strategy, link building and measuring results.',
  'digital marketing strategy':
    'Covered digital marketing strategy — audience research, content and social media, paid campaigns, email and analytics-led optimisation.',
};

export function courseSummary(title: string): string {
  const t = title.trim().toLowerCase();
  if (COURSE_SUMMARIES[t]) return COURSE_SUMMARIES[t];
  const hit = Object.keys(COURSE_SUMMARIES).find((k) => t.includes(k));
  return hit ? COURSE_SUMMARIES[hit] : '';
}

// The publications on the My Work page come from src/data/publications.json.
// This file describes what each entry must contain and checks the JSON
// against that when the site builds. Entries are shown in file order.

import { z } from 'astro/zod';
import data from './publications.json';

const publicationSchema = z.object({
	title: z.string().min(1),
	/** Written however you like, e.g. "Nomura Y, Davey K, Ham J". */
	authors: z.string().min(1),
	/** Journal and volume/pages, e.g. "Journal of Affective Disorders, 234, 335–345". */
	venue: z.string().optional(),
	year: z.number().int().min(1900).max(2100).optional(),
	/** A DOI link or any page for the paper. */
	url: z.string().url().optional(),
});

export type Publication = z.infer<typeof publicationSchema>;

const result = z.object({ publications: z.array(publicationSchema) }).safeParse(data);

if (!result.success) {
	// Name the entry and field so a mistake in publications.json is easy to find.
	const problems = result.error.issues.map((issue) => {
		const [, index, field] = issue.path;
		const where =
			typeof index === 'number'
				? `publication ${index + 1}, "${String(field)}"`
				: issue.path.join('.');
		return `  - ${where}: ${issue.message}`;
	});
	throw new Error(`src/data/publications.json has a problem:\n${problems.join('\n')}`);
}

export const publications: Publication[] = result.data.publications;

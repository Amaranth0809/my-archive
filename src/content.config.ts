import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders'; // 引入最新引擎的物理加载器

const analysis = defineCollection({
    // 必须通过 loader 明确告诉系统去哪个物理路径抓取什么格式的文件
	loader: glob({ pattern: "**/*.md", base: "./src/content/analysis" }), 
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		ipType: z.string().optional(),
	}),
});

const essays = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/essays" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
	}),
});

const reviews = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/content/reviews" }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		language: z.enum(['EN', 'ZH']),
		rating: z.number().optional(),
	}),
});

export const collections = { analysis, essays, reviews };
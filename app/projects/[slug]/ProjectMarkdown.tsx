// "use client";

import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import AutoVideo from "@/app/components/AutoVideo";

type ProjectMarkdownProps = {
  title: string;
  source: string;
};

export default function ProjectMarkdown({
  title,
  source,
}: ProjectMarkdownProps) {
  return (
    <div className="page-x py-16">
    <article className="mx-auto max-w-4xl">
      <h1 className="mb-10 font-serif font-normal text-4xl md:text-6xl leading-[1.05] text-jazz-fg">
        {title}
      </h1>

      <div
        className="
        prose prose-sm md:prose-base prose-invert max-w-none [overflow-wrap:anywhere] [&_pre]:[overflow-wrap:normal] [&_table]:[overflow-wrap:normal]
        prose-headings:font-sans prose-headings:font-semibold prose-h1:font-serif prose-h1:font-normal prose-h1:text-2xl md:prose-h1:text-3xl prose-h2:font-serif prose-h2:font-normal prose-h2:text-2xl md:prose-h2:text-3xl prose-h2:mt-10 md:prose-h2:mt-14
        prose-p:text-jazz-muted prose-li:text-jazz-muted
        prose-strong:text-jazz-fg
        prose-a:text-jazz-accent hover:prose-a:opacity-78
        prose-pre:overflow-x-auto prose-pre:p-0 prose-pre:rounded-xl prose-pre:border prose-pre:border-jazz-line prose-pre:bg-jazz-surface prose-pre:text-jazz-fg
        prose-code:before:content-none prose-code:after:content-none
        prose-hr:border-jazz-line prose-img:rounded-xl prose-img:border prose-img:border-jazz-line prose-img:w-full
        prose-table:block prose-table:overflow-x-auto
        [&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-jazz-surface [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5
        [&_pre_code]:block [&_pre_code]:p-4 [&_pre_code]:text-[13px] [&_pre_code]:leading-relaxed
      "
      >
        <MDXRemote
          source={source}
          components={{ AutoVideo }}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm, remarkMath],
              rehypePlugins: [rehypeKatex, rehypeHighlight],
            },
          }}
        />
      </div>
    </article>
    </div>
  );
}

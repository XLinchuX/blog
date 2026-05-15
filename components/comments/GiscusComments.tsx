"use client";

import Giscus from "@giscus/react";
import { useTheme } from "next-themes";
import {
  GISCUS_REPO,
  GISCUS_REPO_ID,
  GISCUS_CATEGORY,
  GISCUS_CATEGORY_ID,
} from "@/lib/constants";

export default function GiscusComments() {
  const { resolvedTheme } = useTheme();

  return (
    <div className="mt-14 pt-8 border-t border-gray-800">
      <h2 className="text-xl font-bold mb-6">评论</h2>
      <Giscus
        repo={GISCUS_REPO}
        repoId={GISCUS_REPO_ID}
        category={GISCUS_CATEGORY}
        categoryId={GISCUS_CATEGORY_ID}
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={resolvedTheme === "light" ? "light" : "dark"}
        lang="zh-CN"
        loading="lazy"
      />
    </div>
  );
}

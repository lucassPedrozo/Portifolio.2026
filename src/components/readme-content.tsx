import Markdown, { defaultUrlTransform } from 'react-markdown'
import remarkGfm from 'remark-gfm'
import markdownByRepository from 'virtual:github-readme-markdown'

import { getGitHubRepositoryInfo, getRawRepositoryAssetUrl } from '@/lib/project-readme'

type ReadmeContentProps = {
  repository: string
  branch: string
  unavailableLabel: string
}

// Loaded on demand by ReadmeDialog, so the Markdown renderer and README text stay out
// of the initial bundle.
export default function ReadmeContent({
  repository,
  branch,
  unavailableLabel,
}: ReadmeContentProps) {
  const markdown = markdownByRepository[repository]
  const repositoryInfo = getGitHubRepositoryInfo(repository)

  if (!markdown || !repositoryInfo) {
    return (
      <p className="grid min-h-40 place-items-center rounded-md border bg-muted/30 text-sm text-muted-foreground">
        {unavailableLabel}
      </p>
    )
  }

  // Relative paths in a README point into the repository: images load from the CDN
  // mirror, links open the file on GitHub.
  const resolveUrl = (url: string, key: string) => {
    if (/^(https?:|mailto:|#)/i.test(url)) {
      return defaultUrlTransform(url)
    }

    return key === 'src'
      ? getRawRepositoryAssetUrl(repositoryInfo, url, branch)
      : `${repository}/blob/${branch}/${url.replace(/^\.?\//, '')}`
  }

  return (
    <div className="prose prose-sm max-w-none prose-neutral dark:prose-invert prose-headings:tracking-normal prose-a:text-brand-ink prose-code:before:content-none prose-code:after:content-none prose-img:rounded-md">
      <Markdown
        components={{
          a: ({ node: _node, ...props }) => <a {...props} rel="noreferrer" target="_blank" />,
        }}
        remarkPlugins={[remarkGfm]}
        skipHtml
        urlTransform={resolveUrl}
      >
        {markdown}
      </Markdown>
    </div>
  )
}

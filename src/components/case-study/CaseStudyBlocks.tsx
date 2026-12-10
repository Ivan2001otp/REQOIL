import type { CaseStudyBlock, CaseStudyItem } from '../../lib/types'
import { cn } from '../../lib/utils'

function Item({ item }: { item: CaseStudyItem }) {
  return (
    <li className="flex gap-3">
      <span aria-hidden="true" className="mt-[0.72em] size-1.5 shrink-0 rounded-full bg-signal" />
      <span>
        {item.name && <strong className="font-medium text-soft">{item.name}</strong>}
        {item.name && <span className="text-muted">: </span>}
        {item.text}
      </span>
    </li>
  )
}

/** Renders structured case-study content. `compact` is used inside cards. */
export function CaseStudyBlocks({ blocks, compact = false }: { blocks: CaseStudyBlock[]; compact?: boolean }) {
  return (
    <div className={compact ? 'space-y-3' : 'space-y-6'}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p
                key={i}
                className={cn('max-w-3xl leading-relaxed text-silver/85', compact ? 'text-[0.97rem]' : 'text-lg')}
              >
                {block.text}
              </p>
            )
          case 'list':
            return (
              <ul
                key={i}
                className={cn(
                  'max-w-3xl leading-relaxed text-silver/85',
                  compact ? 'space-y-2.5 text-[0.97rem]' : 'space-y-3.5 text-lg',
                )}
              >
                {block.items.map((item) => (
                  <Item key={item.name ?? item.text} item={item} />
                ))}
              </ul>
            )
          case 'table':
            return (
              <div key={i} className="max-w-3xl overflow-x-auto rounded-2xl border border-line">
                <table className="w-full min-w-[28rem] border-collapse text-left">
                  <thead className="bg-ink/50">
                    <tr>
                      {block.columns.map((c) => (
                        <th
                          key={c}
                          scope="col"
                          className="px-5 py-4 font-mono text-xs font-normal tracking-[0.16em] text-muted uppercase"
                        >
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row[0]} className="border-t border-line">
                        {row.map((cell, ci) =>
                          ci === 0 ? (
                            <th key={ci} scope="row" className="px-5 py-4 align-top font-medium text-soft">
                              {cell}
                            </th>
                          ) : (
                            <td key={ci} className={cn('px-5 py-4 align-top text-[0.9rem] text-silver/85', block.mono && 'font-mono')}>
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'callout':
            return (
              <p
                key={i}
                className="max-w-3xl border-l-2 border-signal pl-5 font-display text-xl leading-snug text-soft md:text-2xl"
              >
                {block.text}
              </p>
            )
        }
      })}
    </div>
  )
}

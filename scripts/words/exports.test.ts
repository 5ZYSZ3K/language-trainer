import { execFileSync } from 'node:child_process'
import { mkdtemp, readdir, readFile, rm, utimes, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ensureExports, readExport, readLines, type Export } from './exports'

const one: Export = { file: 'one.jsonl', url: 'https://exports.test/one.jsonl' }
const two: Export = { file: 'two.jsonl', url: 'https://exports.test/two.jsonl' }

let folder: string
beforeEach(async () => {
  folder = await mkdtemp(join(tmpdir(), 'exports-'))
})
afterEach(() => rm(folder, { recursive: true }))

const read = (file: string) => readFile(join(folder, file), 'utf8')
async function ensure(answer: () => Promise<Response>, download = false) {
  const fetch = vi.fn((_url: string | URL | Request) => answer())
  const log: string[] = []
  const done = ensureExports({ folder, exports: [one, two], download, fetch: fetch as typeof globalThis.fetch, log: (line) => log.push(line) })
  const error = await done.then(() => undefined, (reason: Error) => reason.message)
  return { asked: fetch.mock.calls.map(([url]) => url), log, error }
}

describe('ensureExports', () => {
  it('does not download an export that is in the folder, says so with its date, and downloads only the missing one', async () => {
    await writeFile(join(folder, one.file), 'here')
    await utimes(join(folder, one.file), new Date('2026-12-24T12:00:00Z'), new Date('2026-12-24T12:00:00Z'))
    const { asked, log } = await ensure(async () => new Response('new'))
    expect(asked).toEqual([two.url])
    expect(log).toEqual(['Using one.jsonl, already here, from 2026-12-24', `Downloading ${two.url}`])
    expect([await read(one.file), await read(two.file)]).toEqual(['here', 'new'])
  })

  it('downloads all of them again when asked to', async () => {
    await writeFile(join(folder, one.file), 'here')
    expect((await ensure(async () => new Response('new'), true)).asked).toEqual([one.url, two.url])
    expect(await read(one.file)).toBe('new')
  })

  it.each([
    ['breaks off', async () => new Response(new ReadableStream({ start: (stream) => stream.enqueue(new TextEncoder().encode('ha')), pull: (stream) => stream.error(new Error('cut')) }))],
    ['is refused', async () => new Response('no such file', { status: 404 })],
  ])('leaves nothing behind that looks like an export when a download %s, and keeps the export it had', async (_how, answer) => {
    expect((await ensure(answer)).error).toBeDefined()
    expect(await readdir(folder)).toEqual([])
    await writeFile(join(folder, one.file), 'here')
    expect((await ensure(answer, true)).error).toBeDefined()
    expect(await readdir(folder)).toEqual([one.file])
    expect(await read(one.file)).toBe('here')
  })
})

describe('readExport', () => {
  const lines = async (file: string) => {
    const found: unknown[] = []
    for await (const line of readExport(join(folder, file))) found.push(line)
    return found
  }

  it('gives each line of a plain and of a packed export', async () => {
    await writeFile(join(folder, 'a.jsonl'), '{"n":1}\n{"n":2}\n')
    await writeFile(join(folder, 'a.jsonl.gz'), gzipSync('{"n":3}\n'))
    expect([await lines('a.jsonl'), await lines('a.jsonl.gz')]).toEqual([[{ n: 1 }, { n: 2 }], [{ n: 3 }]])
  })

  it('fails on a packed export that is cut short, and on a missing one', async () => {
    await writeFile(join(folder, 'a.jsonl.gz'), gzipSync('{"n":3}\n'.repeat(9999)).subarray(0, 60))
    await expect(lines('a.jsonl.gz')).rejects.toThrow()
    await expect(lines('none.jsonl.gz')).rejects.toThrow()
    await expect(lines('none.jsonl')).rejects.toThrow()
  })
})

describe('readLines', () => {
  const lines = async (file: string) => {
    const found: string[] = []
    for await (const line of readLines(join(folder, file))) found.push(line)
    return found
  }

  it('gives each line of a bzip2 file, and of the one file in a bzip2 archive', async () => {
    await writeFile(join(folder, 'a.tsv'), '1\tAhoj, světe.\n2\tPes štěká.\n')
    execFileSync('tar', ['-cjf', 'b.tar.bz2', 'a.tsv'], { cwd: folder })
    execFileSync('bzip2', ['-k', 'a.tsv'], { cwd: folder })
    const expected = ['1\tAhoj, světe.', '2\tPes štěká.']
    expect([await lines('a.tsv.bz2'), await lines('b.tar.bz2')]).toEqual([expected, expected])
  })

  it('fails on a bzip2 file that is broken or missing', async () => {
    await writeFile(join(folder, 'a.tsv.bz2'), 'no bzip2 at all')
    await expect(lines('a.tsv.bz2')).rejects.toThrow('a.tsv.bz2')
    await expect(lines('none.tar.bz2')).rejects.toThrow('none.tar.bz2')
  })
})

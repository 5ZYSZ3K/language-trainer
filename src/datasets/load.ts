import { findById } from '../registry'
import { SOURCES, type Source } from '../sources'
import type { Dataset } from './dataset'
import { joinFileKey, joinFilePath, type Join } from './join'
import { JOINS } from './joins'
import { datasetPath, poolKey, type Pool } from './pool'

/** Lazy importers of JSON files, by absolute path from the project root: the shape `import.meta.glob` returns. */
export type JsonModules = Readonly<Record<string, () => Promise<unknown>>>

/**
 * Every dataset file, every join file, and every list a join may read, as its own lazily loaded chunk. The build (scripts/check-data.ts)
 * has already validated them, and nothing is fetched at runtime: the JSON is inside the bundle.
 */
const bundledModules: JsonModules = {
  ...import.meta.glob('/data/*/*/*.json', { import: 'default' }),
  ...import.meta.glob('/lists/*/*.json', { import: 'default' }),
}

/**
 * The dataset of a pool, delivered the way its source declares (`provides[].delivery`). `bundled` imports the file from
 * `modules`; `joined` imports the inputs of the pool's join from there and makes the items from them, and rejects if the
 * join cannot; `github` is specified but has no loader yet, so it rejects. The items stay opaque: the caller hands them
 * to the pool's quiz type, whose contract the build has already checked them against. `modules`, `sources` and `joins`
 * are arguments so that the loader can be tested without Vite and the real registries.
 */
export async function loadDataset(
  pool: Pool,
  modules: JsonModules = bundledModules,
  sources: readonly Source[] = SOURCES,
  joins: readonly Join[] = JOINS,
): Promise<Dataset> {
  const entry = findById(sources, pool.source)?.provides.find(
    (provided) => provided.language === pool.language && provided.quizType === pool.quizType,
  )
  if (!entry) throw new Error(`No source provides the pool ${poolKey(pool)}.`)

  switch (entry.delivery.kind) {
    case 'bundled':
      return loadFile(pool, modules)
    case 'joined':
      return joinDataset(pool, modules, joins)
    case 'github':
      throw new Error(`The github delivery is not implemented, so the dataset of ${poolKey(pool)} cannot be loaded.`)
  }
}

/** The dataset file of a pool. */
const loadFile = async (pool: Pool, modules: JsonModules): Promise<Dataset> => (await loadJson(`data/${datasetPath(pool)}`, modules)) as Dataset

/** The joined dataset of a pool, made from its join's inputs, which are loaded side by side. */
async function joinDataset(pool: Pool, modules: JsonModules, joins: readonly Join[]): Promise<Dataset> {
  const join = joins.find((candidate) => poolKey(candidate.pool) === poolKey(pool))
  if (!join) throw new Error(`No join makes the dataset of ${poolKey(pool)}.`)
  const [datasets, files, lists] = await Promise.all([
    Promise.all(join.datasets.map(async (input) => [poolKey(input), (await loadFile(input, modules)).items] as const)),
    Promise.all((join.files ?? []).map(async (file) => [joinFileKey(file), ((await loadJson(`data/${joinFilePath(file)}`, modules)) as Dataset).items] as const)),
    Promise.all(join.lists.map(async (path) => [path, await loadJson(`lists/${path}`, modules)] as const)),
  ])
  return { ...pool, items: join.make({ datasets: Object.fromEntries([...datasets, ...files]), lists: Object.fromEntries(lists) }) }
}

/** The contents of a bundled JSON file, by path from the project root. */
async function loadJson(file: string, modules: JsonModules): Promise<unknown> {
  const load = modules[`/${file}`]
  if (!load) throw new Error(`The bundle has no file ${file}.`)
  return load()
}

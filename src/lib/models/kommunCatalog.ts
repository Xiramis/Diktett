/**
 * Kommunversionens modellkatalog: @handy-computer/models plus de svenska
 * modellerna i src-tauri/src/catalog/kommun.json (samma fil som Rust-sidan
 * läser). Med `kommunOnly` erbjuds bara de svenska modellerna.
 *
 * Importera `catalog` härifrån i stället för från paketet, så att väljare,
 * betyg och väntetider ser samma modeller som backend.
 */
import {
  catalog as packageCatalog,
  createCatalog,
  type CatalogData,
  type CatalogModel,
  type ModelResults,
} from "@handy-computer/models";
import kommun from "../../../src-tauri/src/catalog/kommun.json";

interface KommunFile {
  kommunOnly: boolean;
  includeFromCatalog: { id: string; rank: number }[];
  models: (CatalogModel & { rank?: number; recommended?: boolean })[];
  results: Record<string, ModelResults>;
}

const k = kommun as unknown as KommunFile;
const base = packageCatalog.data;

/** Kommunens modeller i rangordning (lägst rank först). */
export const KOMMUN_MODELS: CatalogModel[] = [...k.models].sort(
  (a, b) => (a.rank ?? 999) - (b.rank ?? 999),
);

export const KOMMUN_ONLY = k.kommunOnly;

// Handys flerspråkiga modeller som också erbjuds, i kommun.json:s ordning.
const INCLUDED: CatalogModel[] = [...k.includeFromCatalog]
  .sort((a, b) => a.rank - b.rank)
  .map(({ id }) => base.models.find((m) => m.id === id))
  .filter((m): m is CatalogModel => m !== undefined);

// Språkdetektorn måste finnas kvar: createCatalog kräver den.
const detector = base.models.filter((m) => m.id === base.languageDetector);

const data: CatalogData = {
  ...base,
  models: KOMMUN_ONLY
    ? [...KOMMUN_MODELS, ...INCLUDED, ...detector]
    : [...KOMMUN_MODELS, ...base.models],
  results: { ...base.results, ...k.results },
};

export const catalog = createCatalog(data);

// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../core/pagination';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { maybeMultipartFormRequestOptions } from '../internal/uploads';
import { path } from '../internal/utils/path';

/**
 * Manage pronunciation dictionaries for text-to-speech synthesis. Dictionaries contain alias items (text replacement) and phoneme items (IPA pronunciation notation) that control how specific words are spoken.
 */
export class PronunciationDicts extends APIResource {
  /**
   * List all pronunciation dictionaries for the authenticated organization. Results
   * are paginated using offset-based pagination.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const pronunciationDictData of client.pronunciationDicts.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: PronunciationDictListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<PronunciationDictDataDefaultFlatPagination, PronunciationDictData> {
    return this._client.getAPIList('/pronunciation_dicts', DefaultFlatPagination<PronunciationDictData>, {
      query,
      ...options,
    });
  }

  /**
   * Create a new pronunciation dictionary for the authenticated organization. Each
   * dictionary contains a list of items that control how specific words are spoken.
   * Items can be alias type (text replacement) or phoneme type (IPA pronunciation
   * notation).
   *
   * As an alternative to providing items directly as JSON, you can upload a
   * dictionary file (PLS/XML or plain text format, max 20 MiB) using
   * multipart/form-data. PLS files use the standard W3C Pronunciation Lexicon
   * Specification XML format. Text files use a line-based format: `word=alias` for
   * aliases, `word:/phoneme/` for IPA phonemes.
   *
   * PLS import rules:
   *
   * - A `<lexeme>` with several `<grapheme>` elements becomes one item per grapheme,
   *   each with the lexeme's alias or phoneme. Graphemes in one lexeme that differ
   *   only by case become one item.
   * - The item limit counts items after this expansion.
   * - The same grapheme (ignoring case) in two lexemes returns 422.
   * - A lexeme with more than one `<alias>`, more than one `<phoneme>`, or both an
   *   alias and a phoneme returns 422.
   * - An element nested inside `<grapheme>`, `<alias>` or `<phoneme>` returns 422.
   * - A file with a `DOCTYPE` declaration returns 422.
   *
   * Limits:
   *
   * - Maximum 5,000 dictionaries per organization
   * - Maximum 2,000 items per dictionary
   * - Text: 1-200 characters and at most 1,600 bytes (UTF-8)
   * - Alias/phoneme value: 1-500 characters and at most 4,000 bytes (UTF-8)
   * - File upload: max 20 MiB (20,971,520 bytes)
   *
   * @example
   * ```ts
   * const pronunciationDictResponse =
   *   await client.pronunciationDicts.create({
   *     items: [
   *       {
   *         alias: 'tel-nicks',
   *         text: 'Telnyx',
   *         type: 'alias',
   *       },
   *     ],
   *     name: 'Brand Names',
   *   });
   * ```
   */
  create(
    body: PronunciationDictCreateParams,
    options?: RequestOptions,
  ): APIPromise<PronunciationDictResponse> {
    return this._client.post(
      '/pronunciation_dicts',
      maybeMultipartFormRequestOptions({ body, ...options }, this._client),
    );
  }

  /**
   * Permanently delete a pronunciation dictionary.
   *
   * @example
   * ```ts
   * await client.pronunciationDicts.delete(
   *   'c215a3e1-be41-4701-97e8-1d3c22f9a5b7',
   * );
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/pronunciation_dicts/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Retrieve a single pronunciation dictionary by ID.
   *
   * @example
   * ```ts
   * const pronunciationDictResponse =
   *   await client.pronunciationDicts.retrieve(
   *     'c215a3e1-be41-4701-97e8-1d3c22f9a5b7',
   *   );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<PronunciationDictResponse> {
    return this._client.get(path`/pronunciation_dicts/${id}`, options);
  }

  /**
   * Update the name and/or items of an existing pronunciation dictionary. The item
   * limits are the same as for create (maximum 2,000 items). Uses optimistic locking
   * — if the dictionary was modified concurrently, the request returns 409 Conflict.
   *
   * @example
   * ```ts
   * const pronunciationDictResponse =
   *   await client.pronunciationDicts.update(
   *     'c215a3e1-be41-4701-97e8-1d3c22f9a5b7',
   *   );
   * ```
   */
  update(
    id: string,
    body: PronunciationDictUpdateParams,
    options?: RequestOptions,
  ): APIPromise<PronunciationDictResponse> {
    return this._client.patch(path`/pronunciation_dicts/${id}`, { body, ...options });
  }
}

export type PronunciationDictDataDefaultFlatPagination = DefaultFlatPagination<PronunciationDictData>;

/**
 * An alias pronunciation item. When the `text` value is found in input, it is
 * replaced with the `alias` before speech synthesis.
 */
export interface PronunciationDictAliasItem {
  /**
   * The replacement text that will be spoken instead: 1-500 characters and at most
   * 4,000 bytes (UTF-8).
   */
  alias: string;

  /**
   * The text to match in the input: 1-200 characters and at most 1,600 bytes
   * (UTF-8). Matching is case-insensitive. Text that starts and ends with a letter,
   * digit or underscore matches whole words only; other text matches anywhere,
   * including inside a word, and only its ASCII letters match case-insensitively.
   * When items overlap, the leftmost match wins, and the longest match wins at the
   * same position.
   */
  text: string;

  /**
   * The item type.
   */
  type: 'alias';
}

/**
 * A pronunciation dictionary record.
 */
export interface PronunciationDictData {
  /**
   * Unique identifier for the pronunciation dictionary.
   */
  id?: string;

  /**
   * ISO 8601 timestamp with millisecond precision.
   */
  created_at?: string;

  /**
   * List of pronunciation items (alias or phoneme type).
   */
  items?: Array<PronunciationDictItem>;

  /**
   * Human-readable name for the dictionary. Must be unique within the organization.
   */
  name?: string;

  /**
   * Identifies the resource type.
   */
  record_type?: 'pronunciation_dict';

  /**
   * ISO 8601 timestamp with millisecond precision.
   */
  updated_at?: string;

  /**
   * Auto-incrementing version number. Increases by 1 on each update. Used for
   * optimistic concurrency control and cache invalidation.
   */
  version?: number;
}

/**
 * A single pronunciation dictionary item. Use type 'alias' to replace matched text
 * with a spoken alias, or type 'phoneme' to specify exact pronunciation using IPA
 * notation.
 */
export type PronunciationDictItem = PronunciationDictAliasItem | PronunciationDictPhonemeItem;

/**
 * A phoneme pronunciation item. When the `text` value is found in input, it is
 * pronounced using the specified IPA phoneme notation.
 */
export interface PronunciationDictPhonemeItem {
  /**
   * The phonetic alphabet used for the phoneme notation.
   */
  alphabet: 'ipa';

  /**
   * The phoneme notation representing the desired pronunciation: 1-500 characters
   * and at most 4,000 bytes (UTF-8).
   */
  phoneme: string;

  /**
   * The text to match in the input: 1-200 characters and at most 1,600 bytes
   * (UTF-8). Matching is case-insensitive. Text that starts and ends with a letter,
   * digit or underscore matches whole words only; other text matches anywhere,
   * including inside a word, and only its ASCII letters match case-insensitively.
   * When items overlap, the leftmost match wins, and the longest match wins at the
   * same position.
   */
  text: string;

  /**
   * The item type.
   */
  type: 'phoneme';
}

/**
 * Response containing a single pronunciation dictionary.
 */
export interface PronunciationDictResponse {
  /**
   * A pronunciation dictionary record.
   */
  data?: PronunciationDictData;
}

export interface PronunciationDictListParams extends DefaultFlatPaginationParams {}

export interface PronunciationDictCreateParams {
  /**
   * List of pronunciation items (alias or phoneme type). 1-2,000 items. Each `text`
   * must be unique, ignoring case.
   */
  items: Array<PronunciationDictItem>;

  /**
   * Human-readable name. Must be unique within the organization.
   */
  name: string;
}

export interface PronunciationDictUpdateParams {
  /**
   * Updated list of pronunciation items (alias or phoneme type). 1-2,000 items. Each
   * `text` must be unique, ignoring case.
   */
  items?: Array<PronunciationDictItem>;

  /**
   * Updated dictionary name.
   */
  name?: string;
}

export declare namespace PronunciationDicts {
  export {
    type PronunciationDictAliasItem as PronunciationDictAliasItem,
    type PronunciationDictData as PronunciationDictData,
    type PronunciationDictItem as PronunciationDictItem,
    type PronunciationDictPhonemeItem as PronunciationDictPhonemeItem,
    type PronunciationDictResponse as PronunciationDictResponse,
    type PronunciationDictDataDefaultFlatPagination as PronunciationDictDataDefaultFlatPagination,
    type PronunciationDictListParams as PronunciationDictListParams,
    type PronunciationDictCreateParams as PronunciationDictCreateParams,
    type PronunciationDictUpdateParams as PronunciationDictUpdateParams,
  };
}

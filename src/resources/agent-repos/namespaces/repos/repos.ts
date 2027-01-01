// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../../core/resource';
import * as AgentReposAPI from '../../agent-repos';
import * as BranchesAPI from './branches';
import { BranchCreateParams, BranchCreateResponse, BranchDeleteParams, Branches } from './branches';
import * as RunsAPI from '../../../ai/assistants/tests/test-suites/runs';
import { APIPromise } from '../../../../core/api-promise';
import { buildHeaders } from '../../../../internal/headers';
import { RequestOptions } from '../../../../internal/request-options';
import { path } from '../../../../internal/utils/path';

export class Repos extends APIResource {
  branches: BranchesAPI.Branches = new BranchesAPI.Branches(this._client);

  /**
   * One page of one namespace's repositories. The order and the matching
   * repositories come from the sort, direction and search query parameters; the page
   * continues from the cursor query parameter.
   *
   * @example
   * ```ts
   * const repos = await client.agentRepos.namespaces.repos.list(
   *   'namespace',
   * );
   * ```
   */
  list(
    namespace: string,
    query: RepoListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RepoListResponse> {
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos`, { query, ...options });
  }

  /**
   * Creates one repository and mints its first write token. The token plaintext is
   * shown once in this answer and never stored.
   *
   * @example
   * ```ts
   * const repo =
   *   await client.agentRepos.namespaces.repos.create(
   *     'namespace',
   *     { name: 'run-42', description: 'Workspace for run 42' },
   *   );
   * ```
   */
  create(
    namespace: string,
    body: RepoCreateParams,
    options?: RequestOptions,
  ): APIPromise<RepoCreateResponse> {
    return this._client.post(path`/agent_repos/namespaces/${namespace}/repos`, { body, ...options });
  }

  /**
   * Deletes the repository's manifest. Object files no manifest names are removed
   * later by the sweep.
   *
   * @example
   * ```ts
   * const repo =
   *   await client.agentRepos.namespaces.repos.delete('name', {
   *     namespace: 'namespace',
   *   });
   * ```
   */
  delete(name: string, params: RepoDeleteParams, options?: RequestOptions): APIPromise<RepoDeleteResponse> {
    const { namespace } = params;
    return this._client.delete(path`/agent_repos/namespaces/${namespace}/repos/${name}`, options);
  }

  /**
   * One repository's view. The view carries no token.
   *
   * @example
   * ```ts
   * const repo =
   *   await client.agentRepos.namespaces.repos.retrieve(
   *     'name',
   *     { namespace: 'namespace' },
   *   );
   * ```
   */
  retrieve(
    name: string,
    params: RepoRetrieveParams,
    options?: RequestOptions,
  ): APIPromise<RepoRetrieveResponse> {
    const { namespace } = params;
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos/${name}`, options);
  }

  /**
   * Changes the fields the body names on a snapshot of the repository and writes the
   * change with one conditional swap of the manifest. A field the body leaves out
   * stays as it is. A repository that changed underneath the snapshot answers 409.
   *
   * @example
   * ```ts
   * const repo =
   *   await client.agentRepos.namespaces.repos.update('name', {
   *     namespace: 'namespace',
   *     read_only: true,
   *   });
   * ```
   */
  update(name: string, params: RepoUpdateParams, options?: RequestOptions): APIPromise<RepoUpdateResponse> {
    const { namespace, ...body } = params;
    return this._client.patch(path`/agent_repos/namespaces/${namespace}/repos/${name}`, { body, ...options });
  }

  /**
   * Answers the raw bytes of the blob that hash names, as application/octet-stream.
   * A hash that names a commit, tree or tag is 404.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.retrieveBlob(
   *     'ecc2efdd09bd231a9ad9bd2aada37aa7ccc3d38a',
   *     { namespace: 'namespace', name: 'name' },
   *   );
   *
   * const content = await response.blob();
   * console.log(content);
   * ```
   */
  retrieveBlob(hash: string, params: RepoRetrieveBlobParams, options?: RequestOptions): APIPromise<Response> {
    const { namespace, name } = params;
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos/${name}/blob/${hash}`, {
      ...options,
      headers: buildHeaders([{ Accept: 'application/octet-stream' }, options?.headers]),
      __binaryResponse: true,
    });
  }

  /**
   * Answers one commit in the same git-native shape as a log item, plus tree.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.retrieveGet(
   *     'ecc2efdd09bd231a9ad9bd2aada37aa7ccc3d38a',
   *     { namespace: 'namespace', name: 'name' },
   *   );
   * ```
   */
  retrieveGet(
    hash: string,
    params: RepoRetrieveGetParams,
    options?: RequestOptions,
  ): APIPromise<RepoRetrieveGetResponse> {
    const { namespace, name } = params;
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos/${name}/commit/${hash}`, options);
  }

  /**
   * Writes one commit on a branch for callers that have no git client. The branch's
   * current head is the commit's parent; a branch that does not exist yet is
   * created. Like a push, the object files go first and the manifest is swapped
   * second.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.commits('name', {
   *     namespace: 'namespace',
   *     author: { name: 'agent', email: 'agent@example.com' },
   *     branch: 'main',
   *     changes: [
   *       {
   *         path: 'config.json',
   *         content_base64: 'eyJkZWJ1ZyI6IHRydWV9Cg==',
   *       },
   *     ],
   *     message: 'Add config',
   *   });
   * ```
   */
  commits(
    name: string,
    params: RepoCommitsParams,
    options?: RequestOptions,
  ): APIPromise<RepoCommitsResponse> {
    const { namespace, ...body } = params;
    return this._client.post(path`/agent_repos/namespaces/${namespace}/repos/${name}/commits`, {
      body,
      ...options,
    });
  }

  /**
   * Merges the repository's pack files into one new pack and swaps the manifest. The
   * change is one conditional write of the manifest: when the repository changed
   * during the compaction, nothing was written and the request may be repeated. A
   * repository with zero or one pack is returned unchanged. The request carries no
   * body; any body is ignored.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.compact('name', {
   *     namespace: 'namespace',
   *   });
   * ```
   */
  compact(
    name: string,
    params: RepoCompactParams,
    options?: RequestOptions,
  ): APIPromise<RepoCompactResponse> {
    const { namespace } = params;
    return this._client.post(path`/agent_repos/namespaces/${namespace}/repos/${name}/compact`, options);
  }

  /**
   * Answers the bytes of the file at the path query parameter in the commit the ref
   * resolves to, as application/octet-stream.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.retrieveFile(
   *     'name',
   *     { namespace: 'namespace', path: 'path' },
   *   );
   *
   * const content = await response.blob();
   * console.log(content);
   * ```
   */
  retrieveFile(name: string, params: RepoRetrieveFileParams, options?: RequestOptions): APIPromise<Response> {
    const { namespace, ...query } = params;
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos/${name}/file`, {
      query,
      ...options,
      headers: buildHeaders([{ Accept: 'application/octet-stream' }, options?.headers]),
      __binaryResponse: true,
    });
  }

  /**
   * The fork's manifest names the same object files as its parent; nothing is copied
   * in the bucket. A write token for the fork is minted; the plaintext is shown once
   * here and never stored.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.fork('name', {
   *     namespace: 'namespace',
   *     name: 'run-43',
   *     default_branch_only: true,
   *   });
   * ```
   */
  fork(name: string, params: RepoForkParams, options?: RequestOptions): APIPromise<RepoForkResponse> {
    const { namespace, ...body } = params;
    return this._client.post(path`/agent_repos/namespaces/${namespace}/repos/${name}/fork`, {
      body,
      ...options,
    });
  }

  /**
   * Starts a background job that creates the repository and imports the git source
   * the body names into it, and answers at once with the repository view marked
   * "importing" plus a fresh write token. A namespace that does not exist is
   * created. The token plaintext is shown once here and never stored.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.import('name', {
   *     namespace: 'namespace',
   *     depth: 1,
   *     github: 'pallets/flask',
   *   });
   * ```
   */
  import(name: string, params: RepoImportParams, options?: RequestOptions): APIPromise<RepoImportResponse> {
    const { namespace, ...body } = params;
    return this._client.post(path`/agent_repos/namespaces/${namespace}/repos/${name}/import`, {
      body,
      ...options,
    });
  }

  /**
   * Walks the first-parent chain from the commit the ref resolves to. An empty ref
   * is HEAD; a ref that does not resolve yields an empty log rather than an error.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.retrieveLog(
   *     'name',
   *     { namespace: 'namespace' },
   *   );
   * ```
   */
  retrieveLog(
    name: string,
    params: RepoRetrieveLogParams,
    options?: RequestOptions,
  ): APIPromise<RepoRetrieveLogResponse> {
    const { namespace, ...query } = params;
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos/${name}/log`, {
      query,
      ...options,
    });
  }

  /**
   * Serves the bytes of the file at path in the tree of ref. The Content-Type comes
   * from the path's extension, falling back to sniffing; HTML, SVG and JavaScript
   * are never served as such but as text/plain; charset=utf-8.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.retrieveRaw(
   *     'name',
   *     {
   *       namespace: 'namespace',
   *       ref: 'ref',
   *       path: 'path',
   *     },
   *   );
   *
   * const content = await response.blob();
   * console.log(content);
   * ```
   */
  retrieveRaw(name: string, params: RepoRetrieveRawParams, options?: RequestOptions): APIPromise<Response> {
    const { namespace, ref, path: path_ } = params;
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos/${name}/raw/${ref}/${path_}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
      __binaryResponse: true,
    });
  }

  /**
   * One item per ref of the repository, sorted by name, with a leading HEAD item
   * describing where HEAD points. HEAD itself is not among the listed refs; it
   * appears only in the leading item.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.retrieveRefs(
   *     'name',
   *     { namespace: 'namespace' },
   *   );
   * ```
   */
  retrieveRefs(
    name: string,
    params: RepoRetrieveRefsParams,
    options?: RequestOptions,
  ): APIPromise<RepoRetrieveRefsResponse> {
    const { namespace } = params;
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos/${name}/refs`, options);
  }

  /**
   * Lists the tokens of one repository, filtered by state. The plaintext of a token
   * is never part of any answer. The matching list is ordered by created_at, newest
   * first, and returned as one page of the page-numbered pagination.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.retrieveTokens(
   *     'name',
   *     { namespace: 'namespace' },
   *   );
   * ```
   */
  retrieveTokens(
    name: string,
    params: RepoRetrieveTokensParams,
    options?: RequestOptions,
  ): APIPromise<RepoRetrieveTokensResponse> {
    const { namespace, ...query } = params;
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos/${name}/tokens`, {
      query,
      ...options,
    });
  }

  /**
   * Answers the immediate entries of the tree that hash names, sorted by name;
   * entries of subtrees are not included.
   *
   * @example
   * ```ts
   * const response =
   *   await client.agentRepos.namespaces.repos.retrieveGet3(
   *     'ecc2efdd09bd231a9ad9bd2aada37aa7ccc3d38a',
   *     { namespace: 'namespace', name: 'name' },
   *   );
   * ```
   */
  retrieveGet3(
    hash: string,
    params: RepoRetrieveGet3Params,
    options?: RequestOptions,
  ): APIPromise<RepoRetrieveGet3Response> {
    const { namespace, name } = params;
    return this._client.get(path`/agent_repos/namespaces/${namespace}/repos/${name}/tree/${hash}`, options);
  }
}

export interface RepoCreateResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: RepoCreateResponse.Data;
}

export namespace RepoCreateResponse {
  export interface Data {
    /**
     * the repository's stable identifier, fixed when the repository is created
     */
    id: string;

    /**
     * write token plaintext, shown once
     */
    token: string;

    created_at: string;

    /**
     * named without its refs/heads/ prefix
     */
    default_branch: string;

    /**
     * the repository's description, null when it has none
     */
    description: string | null;

    /**
     * time of the last change to the repository's refs, by a push or by an import,
     * null before the first one
     */
    last_push_at: string | null;

    name: string;

    namespace: string;

    read_only: boolean;

    /**
     * the URL a git client clones and pushes to
     */
    remote: string;

    /**
     * namespace/name of the repository this was forked from, the URL of the git source
     * this was imported from, null otherwise
     */
    source: string | null;

    /**
     * "importing" while the background import runs, "ready" otherwise
     */
    status: string;

    /**
     * time the token stops working
     */
    token_expires_at: string;

    updated_at: string;
  }
}

export interface RepoRetrieveResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: RepoRetrieveResponse.Data;
}

export namespace RepoRetrieveResponse {
  export interface Data {
    /**
     * the repository's stable identifier, fixed when the repository is created
     */
    id: string;

    created_at: string;

    /**
     * named without its refs/heads/ prefix
     */
    default_branch: string;

    /**
     * the repository's description, null when it has none
     */
    description: string | null;

    /**
     * time of the last change to the repository's refs, by a push or by an import,
     * null before the first one
     */
    last_push_at: string | null;

    name: string;

    namespace: string;

    read_only: boolean;

    /**
     * the URL a git client clones and pushes to
     */
    remote: string;

    /**
     * namespace/name of the repository this was forked from, the URL of the git source
     * this was imported from, null otherwise
     */
    source: string | null;

    /**
     * "importing" while the background import runs, "ready" otherwise
     */
    status: string;

    updated_at: string;
  }
}

export interface RepoUpdateResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: RepoUpdateResponse.Data;
}

export namespace RepoUpdateResponse {
  export interface Data {
    /**
     * the repository's stable identifier, fixed when the repository is created
     */
    id: string;

    created_at: string;

    /**
     * named without its refs/heads/ prefix
     */
    default_branch: string;

    /**
     * the repository's description, null when it has none
     */
    description: string | null;

    /**
     * time of the last change to the repository's refs, by a push or by an import,
     * null before the first one
     */
    last_push_at: string | null;

    name: string;

    namespace: string;

    read_only: boolean;

    /**
     * the URL a git client clones and pushes to
     */
    remote: string;

    /**
     * namespace/name of the repository this was forked from, the URL of the git source
     * this was imported from, null otherwise
     */
    source: string | null;

    /**
     * "importing" while the background import runs, "ready" otherwise
     */
    status: string;

    updated_at: string;
  }
}

export interface RepoListResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: Array<RepoListResponse.Data>;
}

export namespace RepoListResponse {
  export interface Data {
    /**
     * the repository's stable identifier, fixed when the repository is created
     */
    id: string;

    created_at: string;

    /**
     * named without its refs/heads/ prefix
     */
    default_branch: string;

    /**
     * the repository's description, null when it has none
     */
    description: string | null;

    /**
     * time of the last change to the repository's refs, by a push or by an import,
     * null before the first one
     */
    last_push_at: string | null;

    name: string;

    namespace: string;

    read_only: boolean;

    /**
     * the URL a git client clones and pushes to
     */
    remote: string;

    /**
     * namespace/name of the repository this was forked from, the URL of the git source
     * this was imported from, null otherwise
     */
    source: string | null;

    /**
     * "importing" while the background import runs, "ready" otherwise
     */
    status: string;

    updated_at: string;
  }
}

export interface RepoDeleteResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: RepoDeleteResponse.Data;
}

export namespace RepoDeleteResponse {
  export interface Data {
    /**
     * the id of the deleted repository
     */
    id: string;

    /**
     * the name of the deleted repository
     */
    name: string;
  }
}

export interface RepoCommitsResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: RepoCommitsResponse.Data;
}

export namespace RepoCommitsResponse {
  export interface Data {
    /**
     * the branch the commit went on, as the body named it
     */
    branch: string;

    /**
     * 40-character lowercase hex hash of the new commit
     */
    hash: string;

    /**
     * 40-character lowercase hex hash of the parent commit; empty when the branch did
     * not exist and was created
     */
    parent: string;
  }
}

export interface RepoCompactResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: RepoCompactResponse.Data;
}

export namespace RepoCompactResponse {
  export interface Data {
    /**
     * sum of the pack file sizes after the compaction, in bytes
     */
    bytes_after: number;

    /**
     * sum of the pack file sizes before the compaction, in bytes
     */
    bytes_before: number;

    /**
     * number of pack files after the compaction
     */
    packs_after: number;

    /**
     * number of pack files before the compaction
     */
    packs_before: number;
  }
}

export interface RepoForkResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: RepoForkResponse.Data;
}

export namespace RepoForkResponse {
  export interface Data {
    /**
     * the repository's stable identifier, fixed when the repository is created
     */
    id: string;

    /**
     * write token plaintext for the fork, shown once
     */
    token: string;

    created_at: string;

    /**
     * named without its refs/heads/ prefix
     */
    default_branch: string;

    /**
     * the repository's description, null when it has none
     */
    description: string | null;

    /**
     * time of the last change to the repository's refs, by a push or by an import,
     * null before the first one
     */
    last_push_at: string | null;

    name: string;

    namespace: string;

    /**
     * the number of Git objects the fork carries, counted from the object files its
     * manifest names
     */
    objects: number;

    read_only: boolean;

    /**
     * the URL a git client clones and pushes to
     */
    remote: string;

    /**
     * namespace/name of the repository this was forked from, the URL of the git source
     * this was imported from, null otherwise
     */
    source: string | null;

    /**
     * "importing" while the background import runs, "ready" otherwise
     */
    status: string;

    /**
     * time the fork's token stops working
     */
    token_expires_at: string;

    updated_at: string;
  }
}

export interface RepoImportResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: RepoImportResponse.Data;
}

export namespace RepoImportResponse {
  export interface Data {
    /**
     * the repository's stable identifier, fixed when the repository is created
     */
    id: string;

    /**
     * write token plaintext, shown once
     */
    token: string;

    created_at: string;

    /**
     * named without its refs/heads/ prefix
     */
    default_branch: string;

    /**
     * the repository's description, null when it has none
     */
    description: string | null;

    /**
     * time of the last change to the repository's refs, by a push or by an import,
     * null before the first one
     */
    last_push_at: string | null;

    name: string;

    namespace: string;

    read_only: boolean;

    /**
     * the URL a git client clones and pushes to
     */
    remote: string;

    /**
     * namespace/name of the repository this was forked from, the URL of the git source
     * this was imported from, null otherwise
     */
    source: string | null;

    /**
     * "importing" while the background import runs, "ready" otherwise
     */
    status: string;

    /**
     * time the token stops working, in UTC, to the second
     */
    token_expires_at: string;

    updated_at: string;
  }
}

export interface RepoRetrieveGetResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: RepoRetrieveGetResponse.Data;
}

export namespace RepoRetrieveGetResponse {
  export interface Data {
    author?: Data.Author;

    committer?: Data.Committer;

    /**
     * the 40 hex hash of the commit
     */
    hash?: string;

    message?: string;

    /**
     * the hashes of the commit's parents, first parent first
     */
    parents?: Array<string>;

    /**
     * the 40 hex hash of the commit's root tree
     */
    tree?: string;
  }

  export namespace Data {
    export interface Author {
      /**
       * when the change was authored, with the offset the commit carries
       */
      date?: string;

      email?: string;

      name?: string;
    }

    export interface Committer {
      /**
       * when the commit was committed, with the offset the commit carries
       */
      date?: string;

      email?: string;

      name?: string;
    }
  }
}

export interface RepoRetrieveGet3Response extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: Array<RepoRetrieveGet3Response.Data>;
}

export namespace RepoRetrieveGet3Response {
  export interface Data {
    /**
     * the 40 hex hash of the entry's object
     */
    hash?: string;

    /**
     * the octal mode git shows, such as 100644 or 040000
     */
    mode?: string;

    name?: string;

    /**
     * blob, tree, or commit for a submodule entry
     */
    type?: 'blob' | 'tree' | 'commit';
  }
}

export interface RepoRetrieveLogResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: Array<RepoRetrieveLogResponse.Data>;
}

export namespace RepoRetrieveLogResponse {
  export interface Data {
    author_email?: string;

    author_name?: string;

    authored_at?: string;

    committed_at?: string;

    committer_email?: string;

    committer_name?: string;

    /**
     * the 40 hex hash of the commit
     */
    hash?: string;

    message?: string;

    /**
     * the hashes of the commit's parents, first parent first
     */
    parents?: Array<string>;
  }
}

export interface RepoRetrieveRefsResponse extends Omit<AgentReposAPI.Envelope, 'data'> {
  data?: Array<RepoRetrieveRefsResponse.Data>;

  meta?: RunsAPI.Meta;
}

export namespace RepoRetrieveRefsResponse {
  export interface Data {
    /**
     * 40-character lowercase hex commit hash; empty for a symbolic ref other than HEAD
     */
    hash: string;

    /**
     * full ref name, for example refs/heads/main or HEAD
     */
    name: string;

    /**
     * ref name HEAD points at when HEAD is symbolic, for example refs/heads/main;
     * empty otherwise
     */
    target: string;

    /**
     * branch for refs/heads/_, tag for refs/tags/_, head for the leading HEAD item,
     * other otherwise
     */
    type: 'branch' | 'tag' | 'other' | 'head';
  }
}

export interface RepoRetrieveTokensResponse {
  data: Array<RepoRetrieveTokensResponse.Data>;

  meta: RepoRetrieveTokensResponse.Meta;
}

export namespace RepoRetrieveTokensResponse {
  export interface Data {
    /**
     * The identifier of the token, used to revoke it.
     */
    id: string;

    /**
     * The moment the token was minted.
     */
    created_at: string;

    /**
     * The moment the token expires.
     */
    expires_at: string;

    /**
     * The scope of the token, read or write.
     */
    scope: string;

    /**
     * The state of the token at the time of the request: active, expired or revoked.
     */
    state: string;
  }

  export interface Meta {
    /**
     * The 1-based number of this page.
     */
    page_number: number;

    /**
     * The page size this page was asked for.
     */
    page_size: number;

    /**
     * The number of pages the whole matching list fills.
     */
    total_pages: number;

    /**
     * The number of tokens in the whole matching list.
     */
    total_results: number;
  }
}

export interface RepoListParams {
  /**
   * Opaque continuation token from a previous page's meta.next_cursor; the page
   * starts with the first repository named after the cursor's repository.
   */
  cursor?: string;

  /**
   * The order of the sort field: asc or desc.
   */
  direction?: 'asc' | 'desc';

  /**
   * Page size; must be an integer between 1 and 200.
   */
  limit?: number;

  /**
   * Keep only the repositories whose name or description contains this text.
   */
  search?: string;

  /**
   * The field the page is ordered by. The order within one sort value is by name.
   */
  sort?: 'created_at' | 'updated_at' | 'last_push_at' | 'name';
}

export interface RepoCreateParams {
  /**
   * 2 to 63 characters of letters, digits, '.', '\_' and '-', starting with a letter
   * or digit
   */
  name: string;

  /**
   * named without its refs/heads/ prefix
   */
  default_branch?: string;

  description?: string;

  read_only?: boolean;
}

export interface RepoDeleteParams {
  /**
   * The namespace of the repository.
   */
  namespace: string;
}

export interface RepoRetrieveParams {
  /**
   * The namespace of the repository.
   */
  namespace: string;
}

export interface RepoUpdateParams {
  /**
   * Path param: The namespace of the repository.
   */
  namespace: string;

  /**
   * Body param: a valid branch name, without its refs/heads/ prefix; does not move
   * HEAD
   */
  default_branch?: string;

  /**
   * Body param: at most 500 characters; an empty string clears it
   */
  description?: string;

  /**
   * Body param: a present false lifts the flag
   */
  read_only?: boolean;
}

export interface RepoRetrieveBlobParams {
  /**
   * the namespace holding the repository
   */
  namespace: string;

  /**
   * the repository name
   */
  name: string;
}

export interface RepoRetrieveGetParams {
  /**
   * the namespace holding the repository
   */
  namespace: string;

  /**
   * the repository name
   */
  name: string;
}

export interface RepoCommitsParams {
  /**
   * Path param: the namespace of the repository
   */
  namespace: string;

  /**
   * Body param: the identity the commit names as its author and committer
   */
  author: RepoCommitsParams.Author;

  /**
   * Body param: the branch to commit on; created when it does not exist
   */
  branch: string;

  /**
   * Body param
   */
  changes: Array<RepoCommitsParams.Change>;

  /**
   * Body param: the commit message; required
   */
  message: string;

  /**
   * Body param: when set, the commit is written only when the branch is at this
   * hash; a stale value is 409
   */
  expected_head?: string;
}

export namespace RepoCommitsParams {
  /**
   * the identity the commit names as its author and committer
   */
  export interface Author {
    email: string;

    name: string;
  }

  export interface Change {
    /**
     * file path inside the repository
     */
    path: string;

    /**
     * new file content, standard base64 with padding; ignored when delete is true
     */
    content_base64?: string;

    /**
     * true to delete the file
     */
    delete?: boolean;

    /**
     * true to set the executable bit on the file
     */
    executable?: boolean;
  }
}

export interface RepoCompactParams {
  /**
   * the namespace of the repository
   */
  namespace: string;
}

export interface RepoRetrieveFileParams {
  /**
   * Path param: the namespace holding the repository
   */
  namespace: string;

  /**
   * Query param: the path of the file in the commit's tree
   */
  path: string;

  /**
   * Query param: the ref to read at: empty or HEAD is the default branch head, a
   * branch name, a tag name, or a 40 hex hash
   */
  ref?: string;
}

export interface RepoForkParams {
  /**
   * Path param: The namespace of the parent and of the fork.
   */
  namespace: string;

  /**
   * Body param: name of the fork: 2 to 63 characters of letters, digits, '.', '\_'
   * and '-', starting with a letter or digit
   */
  name: string;

  /**
   * Body param: with true the fork carries only HEAD and the default branch's ref,
   * not every ref of the parent
   */
  default_branch_only?: boolean;

  /**
   * Body param
   */
  description?: string;

  /**
   * Body param
   */
  read_only?: boolean;
}

export interface RepoImportParams {
  /**
   * Path param: The namespace the imported repository is created in.
   */
  namespace: string;

  /**
   * Body param: the branch to import; the default when absent
   */
  branch?: string;

  /**
   * Body param: accepted for compatibility; the full history is imported whatever
   * the value. Truncated (shallow) imports are not supported yet.
   */
  depth?: number;

  /**
   * Body param: a GitHub repository as owner/name, imported from
   * https://github.com/owner/name.git. A body names exactly one of url and github.
   */
  github?: string;

  /**
   * Body param
   */
  read_only?: boolean;

  /**
   * Body param: the git source to import; the service refuses URLs it does not
   * allow. A body names exactly one of url and github.
   */
  url?: string;
}

export interface RepoRetrieveLogParams {
  /**
   * Path param: the namespace holding the repository
   */
  namespace: string;

  /**
   * Query param: how many commits to return, from 1 to 1000
   */
  limit?: number;

  /**
   * Query param: how many commits of the chain to skip before the first entry
   */
  offset?: number;

  /**
   * Query param: the ref to walk: empty or HEAD is the default branch head, a branch
   * name, a tag name, or a 40 hex hash
   */
  ref?: string;
}

export interface RepoRetrieveRawParams {
  /**
   * the namespace holding the repository
   */
  namespace: string;

  /**
   * the ref to read at: HEAD, a branch name, a tag name, or a 40 hex hash
   */
  ref: string;

  /**
   * the path of the file in the commit's tree; it may contain slashes
   */
  path: string;
}

export interface RepoRetrieveRefsParams {
  /**
   * the namespace of the repository
   */
  namespace: string;
}

export interface RepoRetrieveTokensParams {
  /**
   * Path param: The namespace that holds the repository.
   */
  namespace: string;

  /**
   * Query param: The 1-based page number to answer; the default is 1. page is also
   * accepted as the plain spelling page.
   */
  'page[number]'?: number;

  /**
   * Query param: The page size, an integer from 1 to 100; the default is 30.
   * per_page is also accepted as the plain spelling.
   */
  'page[size]'?: number;

  /**
   * Query param: Which tokens to list: active (the default), expired, revoked or
   * all, judged at the time of the request.
   */
  state?: 'active' | 'expired' | 'revoked' | 'all';
}

export interface RepoRetrieveGet3Params {
  /**
   * the namespace holding the repository
   */
  namespace: string;

  /**
   * the repository name
   */
  name: string;
}

Repos.Branches = Branches;

export declare namespace Repos {
  export {
    type RepoCreateResponse as RepoCreateResponse,
    type RepoRetrieveResponse as RepoRetrieveResponse,
    type RepoUpdateResponse as RepoUpdateResponse,
    type RepoListResponse as RepoListResponse,
    type RepoDeleteResponse as RepoDeleteResponse,
    type RepoCommitsResponse as RepoCommitsResponse,
    type RepoCompactResponse as RepoCompactResponse,
    type RepoForkResponse as RepoForkResponse,
    type RepoImportResponse as RepoImportResponse,
    type RepoRetrieveGetResponse as RepoRetrieveGetResponse,
    type RepoRetrieveGet3Response as RepoRetrieveGet3Response,
    type RepoRetrieveLogResponse as RepoRetrieveLogResponse,
    type RepoRetrieveRefsResponse as RepoRetrieveRefsResponse,
    type RepoRetrieveTokensResponse as RepoRetrieveTokensResponse,
    type RepoListParams as RepoListParams,
    type RepoCreateParams as RepoCreateParams,
    type RepoDeleteParams as RepoDeleteParams,
    type RepoRetrieveParams as RepoRetrieveParams,
    type RepoUpdateParams as RepoUpdateParams,
    type RepoRetrieveBlobParams as RepoRetrieveBlobParams,
    type RepoRetrieveGetParams as RepoRetrieveGetParams,
    type RepoCommitsParams as RepoCommitsParams,
    type RepoCompactParams as RepoCompactParams,
    type RepoRetrieveFileParams as RepoRetrieveFileParams,
    type RepoForkParams as RepoForkParams,
    type RepoImportParams as RepoImportParams,
    type RepoRetrieveLogParams as RepoRetrieveLogParams,
    type RepoRetrieveRawParams as RepoRetrieveRawParams,
    type RepoRetrieveRefsParams as RepoRetrieveRefsParams,
    type RepoRetrieveTokensParams as RepoRetrieveTokensParams,
    type RepoRetrieveGet3Params as RepoRetrieveGet3Params,
  };

  export {
    Branches as Branches,
    type BranchCreateResponse as BranchCreateResponse,
    type BranchCreateParams as BranchCreateParams,
    type BranchDeleteParams as BranchDeleteParams,
  };
}

// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { DefaultFlatPagination, type DefaultFlatPaginationParams, PagePromise } from '../../core/pagination';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

/**
 * The catalog of actions that routes declare and statements allow or deny.
 */
export class Actions extends APIResource {
  /**
   * Lists the actions that routes declare and statements allow or deny, with the
   * operations each action covers. The catalog is the same for every organization.
   * Search it by action ID, description, or path, or filter it by product or by the
   * path of an operation.
   *
   * Its action is `actions.read`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * // Automatically fetches more pages as needed.
   * for await (const iamAction of client.iam.actions.list()) {
   *   // ...
   * }
   * ```
   */
  list(
    query: ActionListParams | null | undefined = {},
    options?: RequestOptions,
  ): PagePromise<IamActionsDefaultFlatPagination, IamAction> {
    return this._client.getAPIList('/iam/actions', DefaultFlatPagination<IamAction>, { query, ...options });
  }

  /**
   * Returns one action of the catalog and the operations it covers.
   *
   * Its action is `actions.read`. The organization owner can always call this
   * endpoint. Once the organization has enabled IAM, so can a user whose roles allow
   * the action. Service account tokens get `403`.
   *
   * @example
   * ```ts
   * const action = await client.iam.actions.retrieve(
   *   'number_order.create',
   * );
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<ActionRetrieveResponse> {
    return this._client.get(path`/iam/actions/${id}`, options);
  }
}

export type IamActionsDefaultFlatPagination = DefaultFlatPagination<IamAction>;

export interface IamAction {
  /**
   * The action ID, `<resource>.<verb>`.
   */
  id: string;

  /**
   * What the action allows.
   */
  description: string;

  /**
   * The operations that declare this action.
   */
  endpoints: Array<IamAction.Endpoint>;

  /**
   * The product the action belongs to.
   */
  product_id: string | null;

  /**
   * Identifies the type of the resource.
   */
  record_type: 'action';
}

export namespace IamAction {
  export interface Endpoint {
    /**
     * The HTTP method of the operation, or `null` when the route accepts every method.
     */
    method: string | null;

    /**
     * The path of the operation, with its parameters in braces. A route that matches a
     * path prefix or a pattern shows the prefix or the pattern.
     */
    path: string;
  }
}

export interface IamPaginationMeta {
  /**
   * The page returned, counting from 1.
   */
  page_number: number;

  /**
   * The number of results per page.
   */
  page_size: number;

  /**
   * The number of pages.
   */
  total_pages: number;

  /**
   * The number of results across all pages.
   */
  total_results: number;
}

export interface ActionRetrieveResponse {
  data: IamAction;
}

export interface ActionListParams extends DefaultFlatPaginationParams {
  /**
   * Keeps the actions with an operation at exactly this path.
   */
  'filter[path]'?: string;

  /**
   * Keeps the actions with an operation whose path contains this text.
   */
  'filter[path][contains]'?: string;

  /**
   * Keeps the actions of one product.
   */
  'filter[product_id]'?: string;

  /**
   * Matches the action ID, its description, or the path of an operation it covers.
   */
  'filter[search]'?: string;
}

export declare namespace Actions {
  export {
    type IamAction as IamAction,
    type IamPaginationMeta as IamPaginationMeta,
    type ActionRetrieveResponse as ActionRetrieveResponse,
    type IamActionsDefaultFlatPagination as IamActionsDefaultFlatPagination,
    type ActionListParams as ActionListParams,
  };
}

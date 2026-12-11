// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Requirement Groups
 */
export class RequirementGroups extends APIResource {
  /**
   * Returns regulatory requirement groups for the account. Results can be filtered
   * by country, number type, action, approval status, and customer reference.
   *
   * @example
   * ```ts
   * const requirementGroups =
   *   await client.requirementGroups.list();
   * ```
   */
  list(
    query: RequirementGroupListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<RequirementGroupListResponse> {
    return this._client.get('/requirement_groups', { query, ...options });
  }

  /**
   * Creates a regulatory requirement group for a country, number type, and ordering
   * or porting action. Optional customer-reference and requirement values are
   * retained on the created group. Where the requirements that apply depend on who
   * holds the numbers (currently India, `IN`), `end_user_type` is required: send it
   * at creation and then read `regulatory_requirements` from
   * `GET /requirement_groups/{id}` to see which values must be supplied.
   *
   * @example
   * ```ts
   * const requirementGroup =
   *   await client.requirementGroups.create({
   *     action: 'ordering',
   *     country_code: 'US',
   *     phone_number_type: 'local',
   *   });
   * ```
   */
  create(body: RequirementGroupCreateParams, options?: RequestOptions): APIPromise<RequirementGroup> {
    return this._client.post('/requirement_groups', { body, ...options });
  }

  /**
   * Deletes the regulatory requirement group identified by `id`. The response
   * contains the deleted requirement-group representation.
   *
   * @example
   * ```ts
   * const requirementGroup =
   *   await client.requirementGroups.delete('id');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<RequirementGroup> {
    return this._client.delete(path`/requirement_groups/${id}`, options);
  }

  /**
   * Returns the regulatory requirement group identified by `id`, including its
   * requirement values and current approval status.
   *
   * @example
   * ```ts
   * const requirementGroup =
   *   await client.requirementGroups.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<RequirementGroup> {
    return this._client.get(path`/requirement_groups/${id}`, options);
  }

  /**
   * Updates the customer reference or regulatory requirement values on the specified
   * requirement group. The response contains the updated group.
   *
   * @example
   * ```ts
   * const requirementGroup =
   *   await client.requirementGroups.update('id');
   * ```
   */
  update(
    id: string,
    body: RequirementGroupUpdateParams,
    options?: RequestOptions,
  ): APIPromise<RequirementGroup> {
    return this._client.patch(path`/requirement_groups/${id}`, { body, ...options });
  }

  /**
   * Submits the specified regulatory requirement group for approval. The response
   * contains the requirement group with its resulting approval status.
   *
   * @example
   * ```ts
   * const requirementGroup =
   *   await client.requirementGroups.submitForApproval('id');
   * ```
   */
  submitForApproval(id: string, options?: RequestOptions): APIPromise<RequirementGroup> {
    return this._client.post(path`/requirement_groups/${id}/submit_for_approval`, options);
  }
}

export interface RequirementGroup {
  id?: string;

  action?: string;

  country_code?: string;

  created_at?: string;

  customer_reference?: string;

  phone_number_type?: string;

  record_type?: string;

  regulatory_requirements?: Array<UserRequirement>;

  status?: 'approved' | 'unapproved' | 'pending-approval' | 'declined' | 'expired';

  updated_at?: string;
}

export interface UserRequirement {
  created_at?: string;

  expires_at?: string;

  field_type?: string;

  field_value?: string;

  requirement_id?: string;

  status?: 'approved' | 'unapproved' | 'pending-approval' | 'declined' | 'expired';

  updated_at?: string;
}

export type RequirementGroupListResponse = Array<RequirementGroup>;

export interface RequirementGroupListParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[country_code], filter[phone_number_type], filter[action], filter[status],
   * filter[customer_reference]
   */
  filter?: RequirementGroupListParams.Filter;
}

export namespace RequirementGroupListParams {
  /**
   * Consolidated filter parameter (deepObject style). Originally:
   * filter[country_code], filter[phone_number_type], filter[action], filter[status],
   * filter[customer_reference]
   */
  export interface Filter {
    /**
     * Filter requirement groups by action type
     */
    action?: 'ordering' | 'porting' | 'action';

    /**
     * Filter requirement groups by country code (iso alpha 2)
     */
    country_code?: string;

    /**
     * Filter requirement groups by customer reference
     */
    customer_reference?: string;

    /**
     * Filter requirement groups by phone number type.
     */
    phone_number_type?: 'local' | 'toll_free' | 'mobile' | 'national' | 'shared_cost';

    /**
     * Filter requirement groups by status
     */
    status?: 'approved' | 'unapproved' | 'pending-approval' | 'declined' | 'expired';
  }
}

export interface RequirementGroupCreateParams {
  action: 'ordering' | 'porting';

  /**
   * ISO alpha 2 country code
   */
  country_code: string;

  phone_number_type: 'local' | 'toll_free' | 'mobile' | 'national' | 'shared_cost';

  customer_reference?: string;

  /**
   * Who will hold the phone numbers ordered with this requirement group: a business
   * (`company`) or a person (`individual`). Accepted for any country. Required where
   * the regulatory requirements that apply differ for a company and for an
   * individual, which is currently India (`IN`); omitting it there returns `422`.
   * Optional elsewhere. This value is accepted on create, cannot be changed
   * afterwards, and is not returned in the requirement group response.
   */
  end_user_type?: 'company' | 'individual';

  regulatory_requirements?: Array<RequirementGroupCreateParams.RegulatoryRequirement>;
}

export namespace RequirementGroupCreateParams {
  export interface RegulatoryRequirement {
    field_value?: string;

    requirement_id?: string;
  }
}

export interface RequirementGroupUpdateParams {
  /**
   * Reference for the customer
   */
  customer_reference?: string;

  regulatory_requirements?: Array<RequirementGroupUpdateParams.RegulatoryRequirement>;
}

export namespace RequirementGroupUpdateParams {
  export interface RegulatoryRequirement {
    /**
     * New value for the regulatory requirement
     */
    field_value?: string;

    /**
     * Unique identifier for the regulatory requirement
     */
    requirement_id?: string;
  }
}

export declare namespace RequirementGroups {
  export {
    type RequirementGroup as RequirementGroup,
    type UserRequirement as UserRequirement,
    type RequirementGroupListResponse as RequirementGroupListResponse,
    type RequirementGroupListParams as RequirementGroupListParams,
    type RequirementGroupCreateParams as RequirementGroupCreateParams,
    type RequirementGroupUpdateParams as RequirementGroupUpdateParams,
  };
}

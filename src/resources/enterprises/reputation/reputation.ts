// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ExternalVerificationAPI from './external-verification';
import {
  ExternalVerification,
  ExternalVerificationCreateParams,
  ExternalVerificationResource,
  ExternalVerificationStatus,
  ExternalVerificationWrapped,
} from './external-verification';
import * as LoaAPI from './loa';
import { AgentInput, Loa, LoaListResponse, LoaRenderParams, LoaUpdateParams } from './loa';
import * as NumbersAPI from './numbers';
import {
  NumberAssociateParams,
  NumberDisassociateParams,
  NumberListParams,
  NumberOwnershipConfirmParams,
  NumberRefreshParams,
  NumberRefreshResponse,
  NumberRetrieveOwnershipParams,
  NumberRetrieveOwnershipResponse,
  NumberRetrieveParams,
  Numbers,
  ReputationNumberSource,
  ReputationOwnershipStatus,
  ReputationPhoneNumber,
  ReputationPhoneNumberList,
  ReputationPhoneNumberListWithReputation,
  ReputationPhoneNumberWithReputation,
  ReputationPhoneNumbersDefaultFlatPagination,
} from './numbers';
import * as RemediationAPI from './remediation';
import {
  Remediation,
  RemediationCreateParams,
  RemediationListParams,
  RemediationListResponse,
  RemediationListResponsesDefaultFlatPagination,
  RemediationPerNumberResults,
  RemediationRequest,
  RemediationRequestWrapped,
  RemediationRetrieveParams,
  RemediationStatus,
} from './remediation';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Phone-number reputation monitoring (spam-score lookup and tracking).
 */
export class Reputation extends APIResource {
  numbers: NumbersAPI.Numbers = new NumbersAPI.Numbers(this._client);
  loa: LoaAPI.Loa = new LoaAPI.Loa(this._client);
  remediation: RemediationAPI.Remediation = new RemediationAPI.Remediation(this._client);
  externalVerification: ExternalVerificationAPI.ExternalVerificationResource =
    new ExternalVerificationAPI.ExternalVerificationResource(this._client);

  /**
   * Disable Phone Number Reputation. All registered numbers are de-registered as a
   * cascade. The enterprise itself is unaffected. Returns `204` on success, `404` if
   * reputation is not enabled for this enterprise.
   *
   * @example
   * ```ts
   * await client.enterprises.reputation.disable(
   *   '4a6192a4-573d-446d-b3ce-aff9117272a6',
   * );
   * ```
   */
  disable(enterpriseID: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/enterprises/${enterpriseID}/reputation`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Phone Number Reputation tracks how your outbound caller-IDs are perceived (spam
   * risk, engagement, etc.) across the call-screening ecosystem. This endpoint reads
   * the enterprise-level settings: whether the product is enabled, the refresh
   * cadence, and the stored Letter of Authorization document id.
   *
   * Returns `404` if reputation has never been enabled for this enterprise.
   *
   * @example
   * ```ts
   * const enterpriseReputationPublicWrapped =
   *   await client.enterprises.reputation.retrieve(
   *     '4a6192a4-573d-446d-b3ce-aff9117272a6',
   *   );
   * ```
   */
  retrieve(enterpriseID: string, options?: RequestOptions): APIPromise<EnterpriseReputationPublicWrapped> {
    return this._client.get(path`/enterprises/${enterpriseID}/reputation`, options);
  }

  /**
   * Activate Phone Number Reputation for the given enterprise. Requires an uploaded
   * Letter of Authorization document (the `loa_document_id` references the Telnyx
   * Documents API) and a refresh-frequency selection. After activation, individual
   * phone numbers can be registered via `POST .../reputation/numbers`.
   *
   * **Prerequisite**: the calling user must have agreed to the Phone Number
   * Reputation Terms of Service (`POST /terms_of_service/number_reputation/agree`).
   *
   * Failure modes:
   *
   * - `403` - Phone Number Reputation Terms of Service not accepted.
   * - `404` - enterprise does not exist or does not belong to your account.
   * - `400` - reputation already enabled for this enterprise.
   * - `400` - `loa_template_version` is not a known Telnyx reputation LOA template
   *   name (error code `10015`, `detail` lists the accepted names).
   * - `422` - `loa_document_id` missing or `check_frequency` invalid.
   *
   * **Pricing:** This is a billable action. See https://telnyx.com/pricing/numbers
   * for current pricing.
   *
   * @example
   * ```ts
   * const enterpriseReputationPublicWrapped =
   *   await client.enterprises.reputation.enable(
   *     '4a6192a4-573d-446d-b3ce-aff9117272a6',
   *     {
   *       loa_document_id:
   *         '2a7e8337-e803-4057-a4ae-26c40eb0bc6c',
   *       check_frequency: 'business_daily',
   *       loa_template_version: 'reputation_loa_v2',
   *     },
   *   );
   * ```
   */
  enable(
    enterpriseID: string,
    body: ReputationEnableParams,
    options?: RequestOptions,
  ): APIPromise<EnterpriseReputationPublicWrapped> {
    return this._client.post(path`/enterprises/${enterpriseID}/reputation`, { body, ...options });
  }

  /**
   * Update how often Telnyx refreshes the reputation data for this enterprise's
   * registered numbers. The new frequency takes effect on the next scheduled
   * refresh.
   *
   * The enterprise's reputation must be in `approved` status. A request made while
   * the status is `pending` is rejected with `400 Bad Request`.
   *
   * @example
   * ```ts
   * const enterpriseReputationPublicWrapped =
   *   await client.enterprises.reputation.updateFrequency(
   *     '4a6192a4-573d-446d-b3ce-aff9117272a6',
   *     { check_frequency: 'weekly' },
   *   );
   * ```
   */
  updateFrequency(
    enterpriseID: string,
    body: ReputationUpdateFrequencyParams,
    options?: RequestOptions,
  ): APIPromise<EnterpriseReputationPublicWrapped> {
    return this._client.patch(path`/enterprises/${enterpriseID}/reputation/frequency`, { body, ...options });
  }

  /**
   * Set the HTTPS URL that receives number-ownership events for this enterprise:
   * `number_reputation.number.flagged`, `number_reputation.number.removed` and
   * `number_reputation.external_verification.status_changed`. Send
   * `webhook_url: null` to stop receiving them.
   *
   * @example
   * ```ts
   * const enterpriseReputationPublicWrapped =
   *   await client.enterprises.reputation.updateWebhook(
   *     '4a6192a4-573d-446d-b3ce-aff9117272a6',
   *     { webhook_url: 'https://example.com/webhooks/telnyx' },
   *   );
   * ```
   */
  updateWebhook(
    enterpriseID: string,
    body: ReputationUpdateWebhookParams,
    options?: RequestOptions,
  ): APIPromise<EnterpriseReputationPublicWrapped> {
    return this._client.patch(path`/enterprises/${enterpriseID}/reputation/webhook`, { body, ...options });
  }
}

export interface EnterpriseReputationPublic {
  /**
   * How often Telnyx refreshes the stored reputation data for this enterprise's
   * registered numbers.
   */
  check_frequency?: ReputationCheckFrequency;

  created_at?: string;

  enterprise_id?: string;

  /**
   * Review state of the ownership proof that allows adding phone numbers hosted with
   * another provider.
   */
  external_verification_status?: ExternalVerificationAPI.ExternalVerificationStatus | null;

  /**
   * Id of the signed LOA document.
   */
  loa_document_id?: string | null;

  /**
   * `true` when the enterprise must sign the current LOA form before its phone
   * numbers hosted with another provider can be verified: the LOA on file predates
   * the appointment of Telnyx as RND Caller Agent. Get the current form with
   * `GET .../reputation/loa`, then replace the LOA with `PATCH .../reputation/loa`,
   * which is allowed in this case even after approval. Returns to `false` as soon as
   * the new document is recorded. `false` otherwise.
   */
  loa_resign_required?: boolean;

  /**
   * Customer-facing Letter-of-Authorization verification state. `approved` is
   * required (alongside reputation status) before phone numbers can be added.
   */
  loa_status?: 'pending' | 'approved' | 'rejected';

  /**
   * Name of the Telnyx LOA form the LOA on file was generated from. `null` when
   * unknown, for example a letter that was not generated by Telnyx.
   */
  loa_template_version?: string | null;

  /**
   * Populated when `status` is `rejected`.
   */
  rejection_reasons?: Array<string> | null;

  /**
   * Lifecycle status of the enterprise's Phone Number Reputation activation.
   */
  status?: 'pending' | 'approved' | 'deleted' | 'rejected';

  updated_at?: string;

  /**
   * HTTPS URL that receives number-ownership webhook events for this enterprise.
   */
  webhook_url?: string | null;
}

export interface EnterpriseReputationPublicWrapped {
  data: EnterpriseReputationPublic;
}

/**
 * How often Telnyx refreshes the stored reputation data for this enterprise's
 * registered numbers.
 */
export type ReputationCheckFrequency =
  | 'business_daily'
  | 'daily'
  | 'weekly'
  | 'biweekly'
  | 'monthly'
  | 'never';

export interface ReputationEnableParams {
  /**
   * Id of the signed Letter of Authorization document, returned by the Telnyx
   * Documents API after upload (upload via `POST /v2/documents`; see
   * https://developers.telnyx.com/api/documents).
   */
  loa_document_id: string;

  /**
   * How often Telnyx refreshes the stored reputation data for this enterprise's
   * registered numbers.
   */
  check_frequency?: ReputationCheckFrequency;

  /**
   * Name of the Telnyx LOA form the document was generated from, as returned in
   * `template_version` by `GET .../reputation/loa` at the time you rendered it. Copy
   * that value; do not hard-code a form name. Recorded with the document so Telnyx
   * knows which form was signed. Omit when uploading a letter that was not generated
   * by Telnyx. `400` (error code `10015`) when the value is not a known Telnyx
   * reputation LOA template name.
   */
  loa_template_version?: string;
}

export interface ReputationUpdateFrequencyParams {
  /**
   * How often Telnyx refreshes the stored reputation data for this enterprise's
   * registered numbers.
   */
  check_frequency: ReputationCheckFrequency;
}

export interface ReputationUpdateWebhookParams {
  /**
   * HTTPS URL on a publicly routable host. Send `null` to stop receiving
   * number-ownership events.
   */
  webhook_url: string | null;
}

Reputation.Numbers = Numbers;
Reputation.Loa = Loa;
Reputation.Remediation = Remediation;
Reputation.ExternalVerificationResource = ExternalVerificationResource;

export declare namespace Reputation {
  export {
    type EnterpriseReputationPublic as EnterpriseReputationPublic,
    type EnterpriseReputationPublicWrapped as EnterpriseReputationPublicWrapped,
    type ReputationCheckFrequency as ReputationCheckFrequency,
    type ReputationEnableParams as ReputationEnableParams,
    type ReputationUpdateFrequencyParams as ReputationUpdateFrequencyParams,
    type ReputationUpdateWebhookParams as ReputationUpdateWebhookParams,
  };

  export {
    Numbers as Numbers,
    type ReputationNumberSource as ReputationNumberSource,
    type ReputationOwnershipStatus as ReputationOwnershipStatus,
    type ReputationPhoneNumber as ReputationPhoneNumber,
    type ReputationPhoneNumberList as ReputationPhoneNumberList,
    type ReputationPhoneNumberListWithReputation as ReputationPhoneNumberListWithReputation,
    type ReputationPhoneNumberWithReputation as ReputationPhoneNumberWithReputation,
    type NumberRefreshResponse as NumberRefreshResponse,
    type NumberRetrieveOwnershipResponse as NumberRetrieveOwnershipResponse,
    type ReputationPhoneNumbersDefaultFlatPagination as ReputationPhoneNumbersDefaultFlatPagination,
    type NumberListParams as NumberListParams,
    type NumberAssociateParams as NumberAssociateParams,
    type NumberDisassociateParams as NumberDisassociateParams,
    type NumberRetrieveParams as NumberRetrieveParams,
    type NumberRefreshParams as NumberRefreshParams,
    type NumberRetrieveOwnershipParams as NumberRetrieveOwnershipParams,
    type NumberOwnershipConfirmParams as NumberOwnershipConfirmParams,
  };

  export {
    Loa as Loa,
    type AgentInput as AgentInput,
    type LoaListResponse as LoaListResponse,
    type LoaUpdateParams as LoaUpdateParams,
    type LoaRenderParams as LoaRenderParams,
  };

  export {
    Remediation as Remediation,
    type RemediationPerNumberResults as RemediationPerNumberResults,
    type RemediationRequest as RemediationRequest,
    type RemediationRequestWrapped as RemediationRequestWrapped,
    type RemediationStatus as RemediationStatus,
    type RemediationListResponse as RemediationListResponse,
    type RemediationListResponsesDefaultFlatPagination as RemediationListResponsesDefaultFlatPagination,
    type RemediationListParams as RemediationListParams,
    type RemediationCreateParams as RemediationCreateParams,
    type RemediationRetrieveParams as RemediationRetrieveParams,
  };

  export {
    ExternalVerificationResource as ExternalVerificationResource,
    type ExternalVerification as ExternalVerification,
    type ExternalVerificationStatus as ExternalVerificationStatus,
    type ExternalVerificationWrapped as ExternalVerificationWrapped,
    type ExternalVerificationCreateParams as ExternalVerificationCreateParams,
  };
}

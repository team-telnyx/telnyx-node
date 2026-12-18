// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import * as ReputationAPI from './reputation';
import { APIPromise } from '../../../core/api-promise';
import { buildHeaders } from '../../../internal/headers';
import { RequestOptions } from '../../../internal/request-options';
import { path } from '../../../internal/utils/path';

/**
 * Phone-number reputation monitoring (spam-score lookup and tracking).
 */
export class Loa extends APIResource {
  /**
   * Point the enterprise's reputation settings at a new signed LOA document. This
   * resets LOA approval to `pending` (and clears `loa_approved_at`); the new
   * document must be approved before additional phone numbers can be added.
   *
   * Allowed while `loa_status` is `pending` or `rejected`. Once the LOA is
   * `approved` the document is locked in, with one exception: when
   * `loa_resign_required` is `true`, you may replace it with a document generated
   * from a form that appoints Telnyx as RND Caller Agent (send its
   * `loa_template_version`, see `GET .../reputation/loa`). That re-sign also resets
   * `loa_status` to `pending`, so no numbers can be added until the new LOA is
   * approved; `loa_resign_required` becomes `false` as soon as the new document is
   * recorded, so ownership proof can be submitted right away.
   *
   * Failure modes:
   *
   * - `400` - LOA already approved and the change is not a required re-sign ("The
   *   authorization document cannot be changed after it has been approved.").
   * - `400` - `loa_template_version` is not a known Telnyx reputation LOA template
   *   name (error code `10015`, `detail` lists the accepted names).
   * - `404` - enterprise does not exist, does not belong to your account, or
   *   reputation is not enabled.
   *
   * @example
   * ```ts
   * const enterpriseReputationPublicWrapped =
   *   await client.enterprises.reputation.loa.update(
   *     '4a6192a4-573d-446d-b3ce-aff9117272a6',
   *     {
   *       loa_document_id:
   *         '2a7e8337-e803-4057-a4ae-26c40eb0bc6c',
   *       loa_template_version: 'reputation_loa_v2',
   *     },
   *   );
   * ```
   */
  update(
    enterpriseID: string,
    body: LoaUpdateParams,
    options?: RequestOptions,
  ): APIPromise<ReputationAPI.EnterpriseReputationPublicWrapped> {
    return this._client.patch(path`/enterprises/${enterpriseID}/reputation/loa`, { body, ...options });
  }

  /**
   * Render the LOA for this enterprise as a PDF. The enterprise identity, address,
   * and authorized-representative contact are taken from the enterprise record; the
   * optional `agent` block is supplied only when a third-party partner manages the
   * numbers. The response is the PDF itself (unsigned unless a `signature` is
   * provided). Sign it and upload it to the Telnyx Documents API
   * (`POST /v2/documents`, see https://developers.telnyx.com/api/documents) to
   * obtain the `loa_document_id` required by `POST .../reputation`.
   * `GET .../reputation/loa` tells you which form is rendered; pass its
   * `template_version` as `loa_template_version` together with the
   * `loa_document_id`.
   *
   * @example
   * ```ts
   * const response =
   *   await client.enterprises.reputation.loa.render(
   *     '4a6192a4-573d-446d-b3ce-aff9117272a6',
   *   );
   *
   * const content = await response.blob();
   * console.log(content);
   * ```
   */
  render(
    enterpriseID: string,
    body: LoaRenderParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<Response> {
    return this._client.post(path`/enterprises/${enterpriseID}/reputation/loa`, {
      body,
      ...options,
      headers: buildHeaders([{ Accept: 'application/pdf' }, options?.headers]),
      __binaryResponse: true,
    });
  }

  /**
   * Describe the LOA form that `POST .../reputation/loa` renders today.
   * `template_version` is the name of that form (the rendered PDF is named after
   * it); send it back as `loa_template_version` when you enable reputation or
   * replace the LOA with a document generated from that form. Always copy the value
   * from this response rather than hard-coding a form name: the rendered form
   * changes when Telnyx publishes a new version, and the value you send is recorded
   * as the form that was signed. `rnd_caller_agent_appointment` tells you whether
   * the form appoints Telnyx as the enterprise's Caller Agent for the FCC Reassigned
   * Numbers Database (RND); a signed LOA with that appointment is required before
   * phone numbers hosted with another provider can be verified (see
   * `loa_resign_required` on the reputation settings).
   *
   * Failure modes:
   *
   * - `403` - Phone Number Reputation Terms of Service not accepted.
   * - `404` - enterprise does not exist or does not belong to your account.
   *
   * @example
   * ```ts
   * const loas = await client.enterprises.reputation.loa.list(
   *   '4a6192a4-573d-446d-b3ce-aff9117272a6',
   * );
   * ```
   */
  list(enterpriseID: string, options?: RequestOptions): APIPromise<LoaListResponse> {
    return this._client.get(path`/enterprises/${enterpriseID}/reputation/loa`, options);
  }
}

/**
 * Third-party reseller / partner managing the enterprise's phone numbers on its
 * behalf, such as a call center (BPO) acting for a client. Omit when the
 * enterprise manages its own numbers.
 */
export interface AgentInput {
  /**
   * The state or province of the partner's address, as its code, for example IL or
   * ON.
   */
  administrative_area: string;

  /**
   * The city of the partner's address.
   */
  city: string;

  /**
   * The email address of the contact person at the partner.
   */
  contact_email: string;

  /**
   * The name of a contact person at the partner.
   */
  contact_name: string;

  /**
   * The phone number of the contact person at the partner, in E.164 format, for
   * example +13125550000.
   */
  contact_phone: string;

  /**
   * The job title of the contact person at the partner.
   */
  contact_title: string;

  /**
   * The two-letter country code of the partner's address, for example US.
   */
  country: string;

  /**
   * The legal name of the third-party partner or reseller managing these numbers on
   * your behalf.
   */
  legal_name: string;

  /**
   * The postal or ZIP code of the partner's address.
   */
  postal_code: string;

  /**
   * The street address of the partner, including the building number and street
   * name.
   */
  street_address: string;

  /**
   * The trade name (Doing Business As) the partner operates under, if different from
   * its legal name. Leave blank if it does not apply.
   */
  dba?: string | null;

  /**
   * An optional second address line for the partner, such as a suite, unit, or
   * floor. Leave blank if it does not apply.
   */
  extended_address?: string | null;
}

export interface LoaListResponse {
  data: LoaListResponse.Data;
}

export namespace LoaListResponse {
  export interface Data {
    /**
     * `true` when the form appoints Telnyx as the enterprise's Caller Agent for the
     * FCC Reassigned Numbers Database (`reputation_loa_v2` and later). A signed LOA
     * with this appointment is required before numbers hosted with another provider
     * can be verified.
     */
    rnd_caller_agent_appointment: boolean;

    /**
     * Name of the LOA form that `POST .../reputation/loa` renders today; the rendered
     * PDF is named `<template_version>.pdf`. Send it as `loa_template_version` with a
     * document generated from this form.
     */
    template_version: string;
  }
}

export interface LoaUpdateParams {
  /**
   * Id of the new signed LOA document (from the Telnyx Documents API). Changing it
   * resets LOA approval; the new document must be approved before more numbers can
   * be added.
   */
  loa_document_id: string;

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

export interface LoaRenderParams {
  /**
   * Third-party reseller / partner managing the enterprise's phone numbers. Omit
   * when the enterprise works directly with Telnyx.
   */
  agent?: LoaRenderParams.Agent;

  /**
   * Optional signature embedded in the rendered PDF. When omitted the PDF is
   * returned unsigned for the customer to sign and upload.
   */
  signature?: LoaRenderParams.Signature;
}

export namespace LoaRenderParams {
  /**
   * Third-party reseller / partner managing the enterprise's phone numbers. Omit
   * when the enterprise works directly with Telnyx.
   */
  export interface Agent {
    administrative_area: string;

    city: string;

    contact_email: string;

    contact_name: string;

    contact_phone: string;

    contact_title: string;

    country: string;

    legal_name: string;

    postal_code: string;

    street_address: string;

    dba?: string | null;

    extended_address?: string | null;
  }

  /**
   * Optional signature embedded in the rendered PDF. When omitted the PDF is
   * returned unsigned for the customer to sign and upload.
   */
  export interface Signature {
    /**
     * Base64-encoded signature image.
     */
    image_base64: string;

    signer_name?: string | null;
  }
}

export declare namespace Loa {
  export {
    type AgentInput as AgentInput,
    type LoaListResponse as LoaListResponse,
    type LoaUpdateParams as LoaUpdateParams,
    type LoaRenderParams as LoaRenderParams,
  };
}

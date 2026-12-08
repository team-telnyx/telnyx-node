// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import * as SttIntegrationsAPI from './stt-integrations';
import { APIPromise } from '../core/api-promise';
import { buildHeaders } from '../internal/headers';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Register and manage speech-to-text (STT) engines you publish, and find the public engines other organizations published, so an AI Assistant, TeXML, Call Control or a WebSocket session can transcribe with one, using your own key for it, instead of a Telnyx-integrated vendor.
 */
export class SttIntegrations extends APIResource {
  /**
   * List every community STT engine your organization has registered, at any status
   * or visibility. Use `GET /stt_integrations/discoverable` instead to also see
   * other organizations' public, active engines.
   *
   * @example
   * ```ts
   * const sttIntegrations = await client.sttIntegrations.list();
   * ```
   */
  list(
    query: SttIntegrationListParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SttIntegrationListResponse> {
    return this._client.get('/stt_integrations', { query, ...options });
  }

  /**
   * Register a WebSocket speech-to-text engine. The engine starts at `status: draft`
   * and cannot serve other organizations' traffic until an admin approves it (your
   * own organization can try it with its own key meanwhile). It is
   * `visibility: private` unless you set `public`: a private engine can be used only
   * by your organization, a public one by any organization once it is `active`. See
   * the [Community STT engines guide](/docs/voice/stt/community-engines) for the
   * full review flow.
   *
   * `websocket_url` must be `wss://` with a real host; a plain `ws://` URL is
   * rejected, and so is a credential embedded in it. Callers bring their own key for
   * your engine: Telnyx stores none, so there is nothing to register here. The
   * engine needs at least one `models` entry.
   *
   * @example
   * ```ts
   * const communitySttEngine =
   *   await client.sttIntegrations.create({
   *     models: [{ name: 'v1', supported_languages: ['en'] }],
   *     name: 'my-transcription-engine',
   *     websocket_url: 'wss://stt.example.com/stream',
   *   });
   * ```
   */
  create(body: SttIntegrationCreateParams, options?: RequestOptions): APIPromise<CommunitySttEngine> {
    return this._client.post('/stt_integrations', { body, ...options });
  }

  /**
   * List every engine you own (any status or visibility), plus every other
   * organization's engine that is `visibility: public` and `status: active`. Each
   * entry is redacted to the fields needed to reference the engine — no owner
   * identifiers, contact details or review-workflow detail, even for your own rows.
   * A row with `status: active` can be used: set `transcription.model` to the row's
   * `name`, or to `<name>/<model>` for one of its models, and
   * `transcription.api_key_ref` to your own key for the engine (see its
   * `documentation_url`). Your own `draft` engine can be tried by your organization
   * only; your `disabled` and `suspended` engines are listed too, but cannot serve
   * traffic. Using another organization's engine sends your callers' audio to the
   * publisher's server, so check its `data_retention_policy_url` first. The
   * publisher can withdraw a public engine at any time (by making it private,
   * disabling or deleting it), after which calls that name it stop transcribing with
   * it.
   *
   * @example
   * ```ts
   * const response =
   *   await client.sttIntegrations.retrieveDiscoverable();
   * ```
   */
  retrieveDiscoverable(
    query: SttIntegrationRetrieveDiscoverableParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SttIntegrationRetrieveDiscoverableResponse> {
    return this._client.get('/stt_integrations/discoverable', { query, ...options });
  }

  /**
   * Delete one of your own community STT engines. The engine disappears from every
   * listing and lookup and can no longer serve traffic, but its `name` stays
   * reserved for your organization: no other organization can register it, and you
   * can register it again later. An assistant or call still configured with that
   * engine name cannot use it until an engine with that name exists again.
   *
   * @example
   * ```ts
   * await client.sttIntegrations.delete('id');
   * ```
   */
  delete(id: string, options?: RequestOptions): APIPromise<void> {
    return this._client.delete(path`/stt_integrations/${id}`, {
      ...options,
      headers: buildHeaders([{ Accept: '*/*' }, options?.headers]),
    });
  }

  /**
   * Retrieve one of your own community STT engines by ID.
   *
   * @example
   * ```ts
   * const communitySttEngine =
   *   await client.sttIntegrations.retrieve('id');
   * ```
   */
  retrieve(id: string, options?: RequestOptions): APIPromise<CommunitySttEngine> {
    return this._client.get(path`/stt_integrations/${id}`, options);
  }

  /**
   * Update one of your own community STT engines. `PATCH` behaves the same as `PUT`:
   * only the fields you send are changed. `name` cannot be changed after creation:
   * it may be sent only if it equals the engine's current name, otherwise the
   * request is rejected with a `422`. Changing `websocket_url`, any `supported_*`
   * field, `models` (including any model's `supported_languages`), `default_model`,
   * or narrowing-to-public `visibility` invalidates an existing approval — the
   * engine returns to `review_status: null` and must be re-reviewed, since what was
   * approved is no longer what's being served.
   *
   * @example
   * ```ts
   * const communitySttEngine =
   *   await client.sttIntegrations.update('id', {
   *     contact_email: 'stt-oncall@example.com',
   *   });
   * ```
   */
  update(
    id: string,
    body: SttIntegrationUpdateParams,
    options?: RequestOptions,
  ): APIPromise<CommunitySttEngine> {
    return this._client.patch(path`/stt_integrations/${id}`, { body, ...options });
  }

  /**
   * Update one of your own community STT engines. Only the fields you send are
   * changed. `name` cannot be changed after creation: it may be sent only if it
   * equals the engine's current name, otherwise the request is rejected with a
   * `422`. Changing `websocket_url`, any `supported_*` field, `models` (including
   * any model's `supported_languages`), `default_model`, or narrowing-to-public
   * `visibility` invalidates an existing approval — the engine returns to
   * `review_status: null` and must be re-reviewed, since what was approved is no
   * longer what's being served.
   *
   * @example
   * ```ts
   * const communitySttEngine =
   *   await client.sttIntegrations.replace('id', {
   *     contact_email: 'stt-oncall@example.com',
   *   });
   * ```
   */
  replace(
    id: string,
    body: SttIntegrationReplaceParams,
    options?: RequestOptions,
  ): APIPromise<CommunitySttEngine> {
    return this._client.put(path`/stt_integrations/${id}`, { body, ...options });
  }

  /**
   * Pause an `active` engine so it stops serving traffic, without deleting it.
   * Owner-initiated and owner-reversible via `enable`. Only an `active` engine can
   * be disabled. While an engine is disabled, no organization can use it, including
   * other organizations if it is `public`.
   *
   * @example
   * ```ts
   * const communitySttEngine =
   *   await client.sttIntegrations.disable('id');
   * ```
   */
  disable(id: string, options?: RequestOptions): APIPromise<CommunitySttEngine> {
    return this._client.post(path`/stt_integrations/${id}/disable`, options);
  }

  /**
   * Resume a `disabled` engine. Only a `disabled` engine can be enabled — this
   * cannot clear a Telnyx-initiated `suspended` status (an SLA or abuse action).
   * Contact support if your engine is suspended.
   *
   * @example
   * ```ts
   * const communitySttEngine =
   *   await client.sttIntegrations.enable('id');
   * ```
   */
  enable(id: string, options?: RequestOptions): APIPromise<CommunitySttEngine> {
    return this._client.post(path`/stt_integrations/${id}/enable`, options);
  }
}

/**
 * The full record of a community STT engine you own. Select it by the engine's
 * `name` (not its `id`), with your own key for it (`api_key_ref`): on an
 * assistant, `model` is the name, or `<name>/<model>` for one of its `models`; on
 * Call Control, WebSocket streaming and TeXML, the name goes in the engine field
 * and the model in a separate field.
 */
export interface CommunitySttEngine {
  id: string;

  /**
   * The model used when a call names none: the `name` of one of `models`. Always
   * present; with a single model, it is that model.
   */
  default_model: string;

  /**
   * The models your engine offers, each with the languages it supports. A caller
   * selects one by sending its `name` as `model` next to the engine's name; your
   * engine receives it as the `model` connect parameter. At least one, up to 20;
   * each `name` is 1-32 characters: lowercase letters, digits, hyphens, underscores
   * and dots, starting with a letter or digit. A model's `supported_languages` is
   * its own list: a model that lists none accepts any language. Models and their
   * languages are reviewed with the engine: changing them requires re-approval.
   * Sending `models` replaces the whole list.
   */
  models: Array<CommunitySttEngineModel>;

  /**
   * The engine's unique name. Send it as the engine (for example the start of
   * `model` on an assistant).
   */
  name: string;

  organization_id: string;

  /**
   * Whether the engine can serve traffic right now — independent of `visibility` and
   * `review_status`. `draft`: not yet approved (new and awaiting its first review,
   * rejected and awaiting a fix, or approved earlier and awaiting re-review after a
   * review-sensitive change). `active`: serving traffic. `disabled`: owner-paused,
   * reversible via `enable`. `suspended`: Telnyx-paused (an SLA or abuse action) —
   * the owner cannot clear this by calling `enable`; Telnyx can reinstate it.
   */
  status: CommunitySttEngineStatus;

  user_id: string;

  /**
   * `private`: listed only for the owning organization, and usable only by it while
   * `status` is `draft` or `active`. `public`: once `status` is `active`, listed for
   * every organization via `GET /stt_integrations/discoverable` and usable by any
   * organization, by the engine's `name`. A public engine that is not `active`
   * (`draft`, `disabled` or `suspended`) is not usable by other organizations.
   */
  visibility: CommunitySttEngineVisibility;

  websocket_url: string;

  connect_timeout_ms?: number;

  contact_email?: string | null;

  created_at?: string | null;

  data_retention_policy_url?: string | null;

  /**
   * An `https://` page where callers learn how to get a key for your engine and how
   * to use it.
   */
  documentation_url?: string | null;

  fallback_engine?: string | null;

  /**
   * An admin's note, set only alongside a `rejected` review decision.
   */
  review_notes?: string | null;

  /**
   * `pending`: submitted, awaiting an admin decision. `approved`: currently approved
   * for its last-submitted configuration. `rejected`: the last submission was
   * declined; see `review_notes`. `null`: never submitted, or a since-approved
   * engine had a review-sensitive field change and needs re-approval.
   */
  review_status?: 'pending' | 'approved' | 'rejected' | null;

  reviewed_at?: string | null;

  supported_encodings?: Array<string> | null;

  supported_sample_rates?: Array<number> | null;

  updated_at?: string | null;
}

export interface CommunitySttEngineListMeta {
  page_number: number;

  page_size: number;

  total_pages: number;

  total_results: number;
}

/**
 * One model an engine offers, with the languages it supports.
 */
export interface CommunitySttEngineModel {
  /**
   * The model's name, sent by callers as `model` and to your engine as the `model`
   * connect parameter. 1-32 characters: lowercase letters, digits, hyphens,
   * underscores and dots, starting with a letter or digit.
   */
  name: string;

  /**
   * The languages this model supports. Omit or leave empty for no restriction. A
   * model's languages are its own.
   */
  supported_languages?: Array<string>;
}

/**
 * Whether the engine can serve traffic right now — independent of `visibility` and
 * `review_status`. `draft`: not yet approved (new and awaiting its first review,
 * rejected and awaiting a fix, or approved earlier and awaiting re-review after a
 * review-sensitive change). `active`: serving traffic. `disabled`: owner-paused,
 * reversible via `enable`. `suspended`: Telnyx-paused (an SLA or abuse action) —
 * the owner cannot clear this by calling `enable`; Telnyx can reinstate it.
 */
export type CommunitySttEngineStatus = 'draft' | 'active' | 'disabled' | 'suspended';

/**
 * `private`: listed only for the owning organization, and usable only by it while
 * `status` is `draft` or `active`. `public`: once `status` is `active`, listed for
 * every organization via `GET /stt_integrations/discoverable` and usable by any
 * organization, by the engine's `name`. A public engine that is not `active`
 * (`draft`, `disabled` or `suspended`) is not usable by other organizations.
 */
export type CommunitySttEngineVisibility = 'private' | 'public';

/**
 * Every field is optional — only the fields present in the request are changed.
 * `name`, `websocket_url`, `models`, `default_model` and `visibility` reject an
 * explicit `null` (they're required on the underlying record); omit a field
 * entirely to leave it unchanged. Send `null` to clear `documentation_url`,
 * `contact_email`, `data_retention_policy_url` or `fallback_engine`. `name` is
 * immutable: send it only if it equals the current name.
 */
export interface UpdateCommunitySttEngineRequest {
  connect_timeout_ms?: number;

  /**
   * Send `null` to clear it; omit the field to leave it unchanged.
   */
  contact_email?: string | null;

  /**
   * Send `null` to clear it; omit the field to leave it unchanged.
   */
  data_retention_policy_url?: string | null;

  /**
   * The model used when a call names none. Must be the `name` of one of `models`.
   * Required when the engine has more than one model; with a single model it is that
   * model and may be omitted.
   */
  default_model?: string;

  /**
   * An `https://` page where callers learn how to get a key for your engine and how
   * to use it, with a host and no credentials in it, at most 2048 characters. Send
   * `null` to clear it; omit the field to leave it unchanged.
   */
  documentation_url?: string | null;

  /**
   * Send `null` to clear it; omit the field to leave it unchanged.
   */
  fallback_engine?: string | null;

  /**
   * The models your engine offers, each with the languages it supports. A caller
   * selects one by sending its `name` as `model` next to the engine's name; your
   * engine receives it as the `model` connect parameter. At least one, up to 20;
   * each `name` is 1-32 characters: lowercase letters, digits, hyphens, underscores
   * and dots, starting with a letter or digit. A model's `supported_languages` is
   * its own list: a model that lists none accepts any language. Models and their
   * languages are reviewed with the engine: changing them requires re-approval.
   * Sending `models` replaces the whole list.
   */
  models?: Array<CommunitySttEngineModel>;

  /**
   * The engine's unique name, and how you select it: send it as the engine (the
   * start of `model` on an assistant, `<name>` or `<name>/<model>`;
   * `transcription_engine` on Call Control and WebSocket streaming;
   * `transcriptionEngine` in TeXML) together with your own key (`api_key_ref`). 1-64
   * characters: lowercase letters, digits, hyphens and underscores, starting with a
   * letter or digit. Vendor names (`deepgram`, `azure`, `telnyx`, `google`, `xai`,
   * `assemblyai`, `speechmatics`, `soniox`, `parakeet`, `nvidia`, `omi-health`,
   * `humain`, `reson8`, `cohere`, `fish`, `fishaudio`, `fish-audio`, `openai`,
   * `distil-whisper`, and the spellings `omi_health`, `distil_whisper`,
   * `fish_audio`, `deepgram-flux` and `deepgram_flux`), Deepgram's models written
   * without the vendor (`flux`, `flux-multi`, `nova-2`, `nova-3` and
   * `nova-3-medical`), the legacy engine codes `a` and `b`, and `custom` are
   * reserved. Unique across all Telnyx accounts and cannot be changed after
   * creation.
   */
  name?: string;

  /**
   * Audio formats your engine accepts: any of `linear16`, `linear32`, `mulaw`,
   * `alaw`, `opus`, `amr_nb` and `speex`. It must include `linear32`, the format
   * calls and AI Assistants send. Declaring none (or an empty list) means your
   * engine receives `linear16`, `linear32`, `mulaw` or `alaw`; to receive `opus`,
   * `amr_nb` or `speex`, list them.
   */
  supported_encodings?: Array<'linear16' | 'linear32' | 'mulaw' | 'alaw' | 'opus' | 'amr_nb' | 'speex'>;

  /**
   * Audio sample rates (Hz) your engine accepts, from 1 to 48000. It must include
   * `16000`, the rate calls and AI Assistants send. Declaring none (or an empty
   * list) means your engine receives 8000 or 16000 Hz audio; to receive any other
   * rate, list it.
   */
  supported_sample_rates?: Array<number>;

  /**
   * `private`: listed only for the owning organization, and usable only by it while
   * `status` is `draft` or `active`. `public`: once `status` is `active`, listed for
   * every organization via `GET /stt_integrations/discoverable` and usable by any
   * organization, by the engine's `name`. A public engine that is not `active`
   * (`draft`, `disabled` or `suspended`) is not usable by other organizations.
   */
  visibility?: CommunitySttEngineVisibility;

  /**
   * Must be a `wss://` URL with a host on the public internet; the same rules as
   * when registering.
   */
  websocket_url?: string;
}

export interface SttIntegrationListResponse {
  data: Array<CommunitySttEngine>;

  meta: CommunitySttEngineListMeta;
}

export interface SttIntegrationRetrieveDiscoverableResponse {
  data: Array<SttIntegrationRetrieveDiscoverableResponse.Data>;

  meta: CommunitySttEngineListMeta;
}

export namespace SttIntegrationRetrieveDiscoverableResponse {
  /**
   * A redacted projection of a community STT engine, safe to show across
   * organizations — excludes owner identifiers, `contact_email`, and review-workflow
   * fields.
   */
  export interface Data {
    id: string;

    /**
     * The model used when a call names none: the `name` of one of `models`. Always
     * present; with a single model, it is that model.
     */
    default_model: string;

    /**
     * The models your engine offers, each with the languages it supports. A caller
     * selects one by sending its `name` as `model` next to the engine's name; your
     * engine receives it as the `model` connect parameter. At least one, up to 20;
     * each `name` is 1-32 characters: lowercase letters, digits, hyphens, underscores
     * and dots, starting with a letter or digit. A model's `supported_languages` is
     * its own list: a model that lists none accepts any language. Models and their
     * languages are reviewed with the engine: changing them requires re-approval.
     * Sending `models` replaces the whole list.
     */
    models: Array<SttIntegrationsAPI.CommunitySttEngineModel>;

    /**
     * The engine's unique name. Send it as the engine (for example the start of
     * `model` on an assistant).
     */
    name: string;

    /**
     * Whether the engine can serve traffic right now — independent of `visibility` and
     * `review_status`. `draft`: not yet approved (new and awaiting its first review,
     * rejected and awaiting a fix, or approved earlier and awaiting re-review after a
     * review-sensitive change). `active`: serving traffic. `disabled`: owner-paused,
     * reversible via `enable`. `suspended`: Telnyx-paused (an SLA or abuse action) —
     * the owner cannot clear this by calling `enable`; Telnyx can reinstate it.
     */
    status: SttIntegrationsAPI.CommunitySttEngineStatus;

    /**
     * `private`: listed only for the owning organization, and usable only by it while
     * `status` is `draft` or `active`. `public`: once `status` is `active`, listed for
     * every organization via `GET /stt_integrations/discoverable` and usable by any
     * organization, by the engine's `name`. A public engine that is not `active`
     * (`draft`, `disabled` or `suspended`) is not usable by other organizations.
     */
    visibility: SttIntegrationsAPI.CommunitySttEngineVisibility;

    websocket_url: string;

    connect_timeout_ms?: number | null;

    created_at?: string | null;

    data_retention_policy_url?: string | null;

    /**
     * Where to learn how to get a key for this engine and how to use it.
     */
    documentation_url?: string | null;

    supported_encodings?: Array<string> | null;

    supported_sample_rates?: Array<number> | null;
  }
}

export interface SttIntegrationListParams {
  /**
   * Consolidated page parameter (deepObject style). Originally: page[size],
   * page[number]
   */
  page?: SttIntegrationListParams.Page;

  /**
   * Filter by status.
   */
  status?: CommunitySttEngineStatus;

  /**
   * Filter by visibility.
   */
  visibility?: CommunitySttEngineVisibility;
}

export namespace SttIntegrationListParams {
  /**
   * Consolidated page parameter (deepObject style). Originally: page[size],
   * page[number]
   */
  export interface Page {
    number?: number;

    /**
     * Clamped to 1-100.
     */
    size?: number;
  }
}

export interface SttIntegrationCreateParams {
  /**
   * The models your engine offers, each with the languages it supports. A caller
   * selects one by sending its `name` as `model` next to the engine's name; your
   * engine receives it as the `model` connect parameter. At least one, up to 20;
   * each `name` is 1-32 characters: lowercase letters, digits, hyphens, underscores
   * and dots, starting with a letter or digit. A model's `supported_languages` is
   * its own list: a model that lists none accepts any language. Models and their
   * languages are reviewed with the engine: changing them requires re-approval.
   * Sending `models` replaces the whole list.
   */
  models: Array<CommunitySttEngineModel>;

  /**
   * The engine's unique name, and how you select it: send it as the engine (the
   * start of `model` on an assistant, `<name>` or `<name>/<model>`;
   * `transcription_engine` on Call Control and WebSocket streaming;
   * `transcriptionEngine` in TeXML) together with your own key (`api_key_ref`). 1-64
   * characters: lowercase letters, digits, hyphens and underscores, starting with a
   * letter or digit. Vendor names (`deepgram`, `azure`, `telnyx`, `google`, `xai`,
   * `assemblyai`, `speechmatics`, `soniox`, `parakeet`, `nvidia`, `omi-health`,
   * `humain`, `reson8`, `cohere`, `fish`, `fishaudio`, `fish-audio`, `openai`,
   * `distil-whisper`, and the spellings `omi_health`, `distil_whisper`,
   * `fish_audio`, `deepgram-flux` and `deepgram_flux`), Deepgram's models written
   * without the vendor (`flux`, `flux-multi`, `nova-2`, `nova-3` and
   * `nova-3-medical`), the legacy engine codes `a` and `b`, and `custom` are
   * reserved. Unique across all Telnyx accounts and cannot be changed after
   * creation.
   */
  name: string;

  /**
   * The engine's WebSocket endpoint. Must be a `wss://` URL with a host on the
   * public internet: plaintext `ws://`, private, loopback, link-local, shared
   * (carrier-grade NAT), benchmarking, documentation, multicast and reserved
   * addresses, numeric spellings of an address other than the plain dotted form, and
   * internal hostnames (single-label names and names ending in `.local`,
   * `.internal`, `.consul`, `.svc` or `.telnyx.io`, for example) are rejected. Do
   * not embed credentials in the URL: a query parameter whose name looks like a
   * credential (it contains `token`, `key`, `secret`, `password`, `pwd`, `auth`,
   * `credential` or `bearer`) is rejected, and callers send their own key.
   */
  websocket_url: string;

  /**
   * How long a caller waits for your engine's WebSocket handshake before giving up.
   */
  connect_timeout_ms?: number;

  /**
   * Not shown on `GET /stt_integrations/discoverable`; visible only on your own
   * engine record.
   */
  contact_email?: string;

  data_retention_policy_url?: string;

  /**
   * The model used when a call names none. Must be the `name` of one of `models`.
   * Required when the engine has more than one model; with a single model it is that
   * model and may be omitted.
   */
  default_model?: string | null;

  /**
   * An `https://` page where callers learn how to get a key for your engine and how
   * to use it, with a host and no credentials in it, at most 2048 characters. Shown
   * in `GET /stt_integrations/discoverable`.
   */
  documentation_url?: string;

  /**
   * Stored for your own reference only — not currently read by any caller, so
   * setting it has no effect on call behavior yet.
   */
  fallback_engine?: string;

  /**
   * Audio formats your engine accepts: any of `linear16`, `linear32`, `mulaw`,
   * `alaw`, `opus`, `amr_nb` and `speex`. It must include `linear32`, the format
   * calls and AI Assistants send. Declaring none (or an empty list) means your
   * engine receives `linear16`, `linear32`, `mulaw` or `alaw`; to receive `opus`,
   * `amr_nb` or `speex`, list them.
   */
  supported_encodings?: Array<'linear16' | 'linear32' | 'mulaw' | 'alaw' | 'opus' | 'amr_nb' | 'speex'>;

  /**
   * Audio sample rates (Hz) your engine accepts, from 1 to 48000. It must include
   * `16000`, the rate calls and AI Assistants send. Declaring none (or an empty
   * list) means your engine receives 8000 or 16000 Hz audio; to receive any other
   * rate, list it.
   */
  supported_sample_rates?: Array<number>;

  /**
   * `private`: listed only for the owning organization, and usable only by it while
   * `status` is `draft` or `active`. `public`: once `status` is `active`, listed for
   * every organization via `GET /stt_integrations/discoverable` and usable by any
   * organization, by the engine's `name`. A public engine that is not `active`
   * (`draft`, `disabled` or `suspended`) is not usable by other organizations.
   */
  visibility?: CommunitySttEngineVisibility;
}

export interface SttIntegrationRetrieveDiscoverableParams {
  /**
   * Consolidated page parameter (deepObject style). Originally: page[size],
   * page[number]
   */
  page?: SttIntegrationRetrieveDiscoverableParams.Page;

  /**
   * Filter by status.
   */
  status?: CommunitySttEngineStatus;

  /**
   * Filter by visibility.
   */
  visibility?: CommunitySttEngineVisibility;
}

export namespace SttIntegrationRetrieveDiscoverableParams {
  /**
   * Consolidated page parameter (deepObject style). Originally: page[size],
   * page[number]
   */
  export interface Page {
    number?: number;

    /**
     * Clamped to 1-100.
     */
    size?: number;
  }
}

export interface SttIntegrationUpdateParams {
  connect_timeout_ms?: number;

  /**
   * Send `null` to clear it; omit the field to leave it unchanged.
   */
  contact_email?: string | null;

  /**
   * Send `null` to clear it; omit the field to leave it unchanged.
   */
  data_retention_policy_url?: string | null;

  /**
   * The model used when a call names none. Must be the `name` of one of `models`.
   * Required when the engine has more than one model; with a single model it is that
   * model and may be omitted.
   */
  default_model?: string;

  /**
   * An `https://` page where callers learn how to get a key for your engine and how
   * to use it, with a host and no credentials in it, at most 2048 characters. Send
   * `null` to clear it; omit the field to leave it unchanged.
   */
  documentation_url?: string | null;

  /**
   * Send `null` to clear it; omit the field to leave it unchanged.
   */
  fallback_engine?: string | null;

  /**
   * The models your engine offers, each with the languages it supports. A caller
   * selects one by sending its `name` as `model` next to the engine's name; your
   * engine receives it as the `model` connect parameter. At least one, up to 20;
   * each `name` is 1-32 characters: lowercase letters, digits, hyphens, underscores
   * and dots, starting with a letter or digit. A model's `supported_languages` is
   * its own list: a model that lists none accepts any language. Models and their
   * languages are reviewed with the engine: changing them requires re-approval.
   * Sending `models` replaces the whole list.
   */
  models?: Array<CommunitySttEngineModel>;

  /**
   * The engine's unique name, and how you select it: send it as the engine (the
   * start of `model` on an assistant, `<name>` or `<name>/<model>`;
   * `transcription_engine` on Call Control and WebSocket streaming;
   * `transcriptionEngine` in TeXML) together with your own key (`api_key_ref`). 1-64
   * characters: lowercase letters, digits, hyphens and underscores, starting with a
   * letter or digit. Vendor names (`deepgram`, `azure`, `telnyx`, `google`, `xai`,
   * `assemblyai`, `speechmatics`, `soniox`, `parakeet`, `nvidia`, `omi-health`,
   * `humain`, `reson8`, `cohere`, `fish`, `fishaudio`, `fish-audio`, `openai`,
   * `distil-whisper`, and the spellings `omi_health`, `distil_whisper`,
   * `fish_audio`, `deepgram-flux` and `deepgram_flux`), Deepgram's models written
   * without the vendor (`flux`, `flux-multi`, `nova-2`, `nova-3` and
   * `nova-3-medical`), the legacy engine codes `a` and `b`, and `custom` are
   * reserved. Unique across all Telnyx accounts and cannot be changed after
   * creation.
   */
  name?: string;

  /**
   * Audio formats your engine accepts: any of `linear16`, `linear32`, `mulaw`,
   * `alaw`, `opus`, `amr_nb` and `speex`. It must include `linear32`, the format
   * calls and AI Assistants send. Declaring none (or an empty list) means your
   * engine receives `linear16`, `linear32`, `mulaw` or `alaw`; to receive `opus`,
   * `amr_nb` or `speex`, list them.
   */
  supported_encodings?: Array<'linear16' | 'linear32' | 'mulaw' | 'alaw' | 'opus' | 'amr_nb' | 'speex'>;

  /**
   * Audio sample rates (Hz) your engine accepts, from 1 to 48000. It must include
   * `16000`, the rate calls and AI Assistants send. Declaring none (or an empty
   * list) means your engine receives 8000 or 16000 Hz audio; to receive any other
   * rate, list it.
   */
  supported_sample_rates?: Array<number>;

  /**
   * `private`: listed only for the owning organization, and usable only by it while
   * `status` is `draft` or `active`. `public`: once `status` is `active`, listed for
   * every organization via `GET /stt_integrations/discoverable` and usable by any
   * organization, by the engine's `name`. A public engine that is not `active`
   * (`draft`, `disabled` or `suspended`) is not usable by other organizations.
   */
  visibility?: CommunitySttEngineVisibility;

  /**
   * Must be a `wss://` URL with a host on the public internet; the same rules as
   * when registering.
   */
  websocket_url?: string;
}

export interface SttIntegrationReplaceParams {
  connect_timeout_ms?: number;

  /**
   * Send `null` to clear it; omit the field to leave it unchanged.
   */
  contact_email?: string | null;

  /**
   * Send `null` to clear it; omit the field to leave it unchanged.
   */
  data_retention_policy_url?: string | null;

  /**
   * The model used when a call names none. Must be the `name` of one of `models`.
   * Required when the engine has more than one model; with a single model it is that
   * model and may be omitted.
   */
  default_model?: string;

  /**
   * An `https://` page where callers learn how to get a key for your engine and how
   * to use it, with a host and no credentials in it, at most 2048 characters. Send
   * `null` to clear it; omit the field to leave it unchanged.
   */
  documentation_url?: string | null;

  /**
   * Send `null` to clear it; omit the field to leave it unchanged.
   */
  fallback_engine?: string | null;

  /**
   * The models your engine offers, each with the languages it supports. A caller
   * selects one by sending its `name` as `model` next to the engine's name; your
   * engine receives it as the `model` connect parameter. At least one, up to 20;
   * each `name` is 1-32 characters: lowercase letters, digits, hyphens, underscores
   * and dots, starting with a letter or digit. A model's `supported_languages` is
   * its own list: a model that lists none accepts any language. Models and their
   * languages are reviewed with the engine: changing them requires re-approval.
   * Sending `models` replaces the whole list.
   */
  models?: Array<CommunitySttEngineModel>;

  /**
   * The engine's unique name, and how you select it: send it as the engine (the
   * start of `model` on an assistant, `<name>` or `<name>/<model>`;
   * `transcription_engine` on Call Control and WebSocket streaming;
   * `transcriptionEngine` in TeXML) together with your own key (`api_key_ref`). 1-64
   * characters: lowercase letters, digits, hyphens and underscores, starting with a
   * letter or digit. Vendor names (`deepgram`, `azure`, `telnyx`, `google`, `xai`,
   * `assemblyai`, `speechmatics`, `soniox`, `parakeet`, `nvidia`, `omi-health`,
   * `humain`, `reson8`, `cohere`, `fish`, `fishaudio`, `fish-audio`, `openai`,
   * `distil-whisper`, and the spellings `omi_health`, `distil_whisper`,
   * `fish_audio`, `deepgram-flux` and `deepgram_flux`), Deepgram's models written
   * without the vendor (`flux`, `flux-multi`, `nova-2`, `nova-3` and
   * `nova-3-medical`), the legacy engine codes `a` and `b`, and `custom` are
   * reserved. Unique across all Telnyx accounts and cannot be changed after
   * creation.
   */
  name?: string;

  /**
   * Audio formats your engine accepts: any of `linear16`, `linear32`, `mulaw`,
   * `alaw`, `opus`, `amr_nb` and `speex`. It must include `linear32`, the format
   * calls and AI Assistants send. Declaring none (or an empty list) means your
   * engine receives `linear16`, `linear32`, `mulaw` or `alaw`; to receive `opus`,
   * `amr_nb` or `speex`, list them.
   */
  supported_encodings?: Array<'linear16' | 'linear32' | 'mulaw' | 'alaw' | 'opus' | 'amr_nb' | 'speex'>;

  /**
   * Audio sample rates (Hz) your engine accepts, from 1 to 48000. It must include
   * `16000`, the rate calls and AI Assistants send. Declaring none (or an empty
   * list) means your engine receives 8000 or 16000 Hz audio; to receive any other
   * rate, list it.
   */
  supported_sample_rates?: Array<number>;

  /**
   * `private`: listed only for the owning organization, and usable only by it while
   * `status` is `draft` or `active`. `public`: once `status` is `active`, listed for
   * every organization via `GET /stt_integrations/discoverable` and usable by any
   * organization, by the engine's `name`. A public engine that is not `active`
   * (`draft`, `disabled` or `suspended`) is not usable by other organizations.
   */
  visibility?: CommunitySttEngineVisibility;

  /**
   * Must be a `wss://` URL with a host on the public internet; the same rules as
   * when registering.
   */
  websocket_url?: string;
}

export declare namespace SttIntegrations {
  export {
    type CommunitySttEngine as CommunitySttEngine,
    type CommunitySttEngineListMeta as CommunitySttEngineListMeta,
    type CommunitySttEngineModel as CommunitySttEngineModel,
    type CommunitySttEngineStatus as CommunitySttEngineStatus,
    type CommunitySttEngineVisibility as CommunitySttEngineVisibility,
    type UpdateCommunitySttEngineRequest as UpdateCommunitySttEngineRequest,
    type SttIntegrationListResponse as SttIntegrationListResponse,
    type SttIntegrationRetrieveDiscoverableResponse as SttIntegrationRetrieveDiscoverableResponse,
    type SttIntegrationListParams as SttIntegrationListParams,
    type SttIntegrationCreateParams as SttIntegrationCreateParams,
    type SttIntegrationRetrieveDiscoverableParams as SttIntegrationRetrieveDiscoverableParams,
    type SttIntegrationUpdateParams as SttIntegrationUpdateParams,
    type SttIntegrationReplaceParams as SttIntegrationReplaceParams,
  };
}

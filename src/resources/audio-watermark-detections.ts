// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { type Uploadable } from '../core/uploads';
import { RequestOptions } from '../internal/request-options';
import { multipartFormRequestOptions } from '../internal/uploads';

/**
 * Detect the Telnyx text-to-speech watermark in audio.
 */
export class AudioWatermarkDetections extends APIResource {
  /**
   * Upload an audio file and check whether it contains the watermark that Telnyx
   * text-to-speech embeds in synthesized speech. The request is synchronous: the
   * response carries the result. Every channel is read on its own, so in a call
   * recorded with one channel per leg, the result shows which leg carries Telnyx TTS
   * audio.
   *
   * Supported formats: WAV (PCM, µ-law, A-law, float), MP3, FLAC, OGG (Vorbis or
   * Opus) and AIFF, with up to 8 channels. Audio from 8 kHz to 48 kHz is read at its
   * own rate; other rates are resampled to 24 kHz first. The file can be up to 100
   * MB and 60 minutes per channel. AAC/M4A and video containers are not supported;
   * convert them first.
   *
   * The audio is held in memory for the read only and is not stored. The response
   * never contains the watermark payload or the organization the audio was
   * synthesized for.
   *
   * For audio that is still coming in, use the WebSocket endpoint
   * `wss://api.telnyx.com/v2/audio_watermark_detections/stream`.
   *
   * @example
   * ```ts
   * const audioWatermarkDetection =
   *   await client.audioWatermarkDetections.create({
   *     file: fs.createReadStream('path/to/file'),
   *   });
   * ```
   */
  create(
    body: AudioWatermarkDetectionCreateParams,
    options?: RequestOptions,
  ): APIPromise<AudioWatermarkDetectionCreateResponse> {
    return this._client.post(
      '/audio_watermark_detections',
      multipartFormRequestOptions({ body, ...options }, this._client),
    );
  }
}

export interface AudioWatermarkDetectionCreateResponse {
  /**
   * The result of one watermark detection.
   */
  data: AudioWatermarkDetectionCreateResponse.Data;
}

export namespace AudioWatermarkDetectionCreateResponse {
  /**
   * The result of one watermark detection.
   */
  export interface Data {
    /**
     * Unique identifier of this detection. Detections are not stored, so it cannot be
     * retrieved later; quote it when you contact support.
     */
    id: string;

    /**
     * What was read.
     */
    audio: Data.Audio;

    /**
     * The result for each channel of the audio, in channel order.
     */
    channels: Array<Data.Channel>;

    /**
     * How much to rely on `watermark_detected`. When a watermark was detected, the
     * confidence of the best channel; otherwise the confidence of the least certain
     * channel.
     *
     * - `high`: the watermark read directly; or no watermark and no sign of one in at
     *   least 20 seconds of audio, or in a channel of digital silence.
     * - `medium`: the watermark read only after a wider search, for example after
     *   skipping unmarked stretches; or no watermark and no sign of one in less than
     *   20 seconds of audio.
     * - `low`: no watermark could be read, but the audio shows signs of one (for
     *   example, marked audio too damaged by compression to read); or less than 2
     *   seconds of audio.
     */
    confidence: 'high' | 'medium' | 'low';

    /**
     * ISO 8601 timestamp of the detection, in UTC with millisecond precision.
     */
    created_at: string;

    /**
     * Identifies the type of the resource.
     */
    record_type: 'audio_watermark_detection';

    /**
     * `true` when the Telnyx TTS watermark was read on at least one channel. A `true`
     * result is very unlikely to be wrong: the watermark carries a checksum that must
     * match. `false` means no watermark was read; it does not prove the audio is not
     * synthetic.
     */
    watermark_detected: boolean;
  }

  export namespace Data {
    /**
     * What was read.
     */
    export interface Audio {
      /**
       * Number of channels read.
       */
      channels: number;

      /**
       * Duration of the audio, in milliseconds.
       */
      duration_millis: number;

      /**
       * Container format of the file as detected, in lower case: for example `wav`,
       * `mp3`, `flac`, `ogg` or `aiff`. On the WebSocket stream, the `format` query
       * parameter.
       */
      format: string;

      /**
       * Sample rate the audio was read at, in Hz. It is the file's own rate from 8000 to
       * 48000, and 24000 for files resampled from a rate outside that range.
       */
      sample_rate: number;
    }

    export interface Channel {
      /**
       * Zero-based channel index.
       */
      channel: number;

      /**
       * `true` when the watermark was read on this channel.
       */
      watermark_detected: boolean;
    }
  }
}

export interface AudioWatermarkDetectionCreateParams {
  /**
   * The audio file: WAV (PCM, µ-law, A-law, float), MP3, FLAC, OGG (Vorbis or Opus)
   * or AIFF, up to 8 channels, 100 MB and 60 minutes per channel. Send each call leg
   * on its own channel when you have them: a mono mix of both parties reads less
   * reliably.
   */
  file: Uploadable;
}

export declare namespace AudioWatermarkDetections {
  export {
    type AudioWatermarkDetectionCreateResponse as AudioWatermarkDetectionCreateResponse,
    type AudioWatermarkDetectionCreateParams as AudioWatermarkDetectionCreateParams,
  };
}

// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as CdrUsageReportsAPI from './cdr-usage-reports';
import {
  CdrUsageReportFetchSyncParams,
  CdrUsageReportFetchSyncResponse,
  CdrUsageReports,
} from './cdr-usage-reports';
import * as MdrUsageReportsAPI from './mdr-usage-reports';
import {
  MdrUsageReport,
  MdrUsageReportCreateParams,
  MdrUsageReportCreateResponse,
  MdrUsageReportDeleteResponse,
  MdrUsageReportFetchSyncParams,
  MdrUsageReportFetchSyncResponse,
  MdrUsageReportListParams,
  MdrUsageReportRetrieveResponse,
  MdrUsageReports,
  MdrUsageReportsDefaultFlatPagination,
  PaginationMetaReporting,
  ReportingPaginationMeta77109e5d17,
} from './mdr-usage-reports';

export class Reports extends APIResource {
  cdrUsageReports: CdrUsageReportsAPI.CdrUsageReports = new CdrUsageReportsAPI.CdrUsageReports(this._client);
  mdrUsageReports: MdrUsageReportsAPI.MdrUsageReports = new MdrUsageReportsAPI.MdrUsageReports(this._client);
}

Reports.CdrUsageReports = CdrUsageReports;
Reports.MdrUsageReports = MdrUsageReports;

export declare namespace Reports {
  export {
    CdrUsageReports as CdrUsageReports,
    type CdrUsageReportFetchSyncResponse as CdrUsageReportFetchSyncResponse,
    type CdrUsageReportFetchSyncParams as CdrUsageReportFetchSyncParams,
  };

  export {
    MdrUsageReports as MdrUsageReports,
    type MdrUsageReport as MdrUsageReport,
    type PaginationMetaReporting as PaginationMetaReporting,
    type ReportingPaginationMeta77109e5d17 as ReportingPaginationMeta77109e5d17,
    type MdrUsageReportCreateResponse as MdrUsageReportCreateResponse,
    type MdrUsageReportRetrieveResponse as MdrUsageReportRetrieveResponse,
    type MdrUsageReportDeleteResponse as MdrUsageReportDeleteResponse,
    type MdrUsageReportFetchSyncResponse as MdrUsageReportFetchSyncResponse,
    type MdrUsageReportsDefaultFlatPagination as MdrUsageReportsDefaultFlatPagination,
    type MdrUsageReportListParams as MdrUsageReportListParams,
    type MdrUsageReportCreateParams as MdrUsageReportCreateParams,
    type MdrUsageReportFetchSyncParams as MdrUsageReportFetchSyncParams,
  };
}

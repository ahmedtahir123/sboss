/**
 * API Client Service
 * Handles all HTTP requests with mock data
 */

import { generateMockJWT, decodeMockJWT, AuthPayload } from './mock-data/jwt';
import { findUserByEmail, validatePassword } from './mock-data/users';
import * as operationsData from './mock-data/operations';
import * as wmiSource from './wmi-data';
import * as iocData from './mock-data/ioc';
import * as publicData from './mock-data/public';

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Simulate network delay
const simulateDelay = (ms: number = 300) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Authentication API Client
export const authApi = {
  async login(email: string, password: string): Promise<ApiResponse<{ token: string; user: any }>> {
    await simulateDelay(400);

    const user = findUserByEmail(email);
    if (!user || !validatePassword(user, password)) {
      return {
        success: false,
        error: 'Invalid email or password',
      };
    }

    const token = generateMockJWT({
      userId: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    return {
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        },
      },
    };
  },

  async signup(email: string, password: string, name: string): Promise<ApiResponse<null>> {
    await simulateDelay(400);
    // Mock signup - in real app, would create user
    return {
      success: true,
      message: 'Account created successfully. Check your email to verify.',
    };
  },

  async logout(): Promise<ApiResponse<null>> {
    await simulateDelay(200);
    return {
      success: true,
      message: 'Logged out successfully',
    };
  },

  async getCurrentUser(token: string): Promise<ApiResponse<any>> {
    await simulateDelay(200);

    const payload = decodeMockJWT(token);
    if (!payload) {
      return {
        success: false,
        error: 'Invalid or expired token',
      };
    }

    return {
      success: true,
      data: {
        id: payload.userId,
        email: payload.email,
        name: payload.name,
        role: payload.role,
      },
    };
  },

  async refreshToken(token: string): Promise<ApiResponse<{ token: string }>> {
    await simulateDelay(200);

    const payload = decodeMockJWT(token);
    if (!payload) {
      return {
        success: false,
        error: 'Invalid or expired token',
      };
    }

    const newToken = generateMockJWT({
      userId: payload.userId,
      email: payload.email,
      role: payload.role,
      name: payload.name,
    });

    return {
      success: true,
      data: { token: newToken },
    };
  },
};

// Operations Dashboard APIs
export const operationsApi = {
  async getKPIs(): Promise<ApiResponse<typeof operationsData.operationsKPIsMockData>> {
    await simulateDelay(300);
    return {
      success: true,
      data: operationsData.operationsKPIsMockData,
    };
  },

  async getTrafficDetail(): Promise<ApiResponse<typeof operationsData.trafficDetailMockData>> {
    await simulateDelay(350);
    return {
      success: true,
      data: operationsData.trafficDetailMockData,
    };
  },

  async getUserMix(): Promise<ApiResponse<typeof operationsData.userMixMockData>> {
    await simulateDelay(300);
    return {
      success: true,
      data: operationsData.userMixMockData,
    };
  },

  async getInteractionTrends(): Promise<ApiResponse<typeof operationsData.interactionTrendsMockData>> {
    await simulateDelay(350);
    return {
      success: true,
      data: operationsData.interactionTrendsMockData,
    };
  },

  async getGeographies(): Promise<ApiResponse<typeof operationsData.geographiesMockData>> {
    await simulateDelay(300);
    return {
      success: true,
      data: operationsData.geographiesMockData,
    };
  },
};

// WMI Dashboard APIs
export const wmiApi = {
  async getAssets(): Promise<ApiResponse<typeof wmiSource.assets>> {
    await simulateDelay(400);
    return {
      success: true,
      data: wmiSource.assets,
    };
  },

  async getEOIs(): Promise<ApiResponse<typeof wmiSource.eois>> {
    await simulateDelay(350);
    return {
      success: true,
      data: wmiSource.eois,
    };
  },

  async getQueries(): Promise<ApiResponse<typeof wmiSource.queriesMockData>> {
    await simulateDelay(300);
    return {
      success: true,
      data: wmiSource.queriesMockData,
    };
  },

  async getPlatformUsers(): Promise<ApiResponse<typeof wmiSource.platformUsers>> {
    await simulateDelay(250);
    return {
      success: true,
      data: wmiSource.platformUsers,
    };
  },

  async getPipeline(): Promise<ApiResponse<typeof wmiSource.pipeline>> {
    await simulateDelay(300);
    return {
      success: true,
      data: wmiSource.pipeline,
    };
  },

  async getAuthorities(): Promise<ApiResponse<typeof wmiSource.authorities>> {
    await simulateDelay(250);
    return {
      success: true,
      data: wmiSource.authorities,
    };
  },

  async getCategories(): Promise<ApiResponse<typeof wmiSource.categories>> {
    await simulateDelay(250);
    return {
      success: true,
      data: wmiSource.categories,
    };
  },
};

// IOC Dashboard APIs
export const iocApi = {
  async getOversight(): Promise<ApiResponse<typeof iocData.iocOversightMetrics>> {
    await simulateDelay(300);
    return {
      success: true,
      data: iocData.iocOversightMetrics,
    };
  },

  async getFunnel(): Promise<ApiResponse<typeof iocData.conversionFunnelData>> {
    await simulateDelay(350);
    return {
      success: true,
      data: iocData.conversionFunnelData,
    };
  },

  async getTrends(): Promise<ApiResponse<typeof iocData.marketplaceTrendsMockData>> {
    await simulateDelay(350);
    return {
      success: true,
      data: iocData.marketplaceTrendsMockData,
    };
  },

  async getSectorEngagement(): Promise<ApiResponse<typeof iocData.sectorEngagementMockData>> {
    await simulateDelay(350);
    return {
      success: true,
      data: iocData.sectorEngagementMockData,
    };
  },

  async getAdminOperations(): Promise<ApiResponse<typeof iocData.adminOperationsMockData>> {
    await simulateDelay(300);
    return {
      success: true,
      data: iocData.adminOperationsMockData,
    };
  },

  async getSectorActivity(): Promise<ApiResponse<typeof iocData.sectorActivityMockData>> {
    await simulateDelay(350);
    return {
      success: true,
      data: iocData.sectorActivityMockData,
    };
  },
};

// Public Dashboard APIs (No auth required)
//
// The Market Intelligence dashboard is served by three consolidated endpoints:
//   1. getFilters    — dropdown options for the global filter bar
//   2. getCensusData — scoped category totals (Sector Intelligence panel)
//   3. getSbossData  — full district + establishment dataset (map, KPIs,
//                      trending departments, license distribution)
// The geographic filter is passed to both getCensusData and getSbossData.
export const publicApi = {
  async getFilters(): Promise<ApiResponse<publicData.PublicFilterOptions>> {
    await simulateDelay(200);
    return {
      success: true,
      data: publicData.getPublicFilterOptions(),
    };
  },

  async getCensusData(
    filters?: publicData.PublicDashboardFilters,
  ): Promise<ApiResponse<publicData.PublicCensusData>> {
    await simulateDelay(350);
    return {
      success: true,
      data: publicData.getCensusDataForFilters(filters),
    };
  },

  async getSbossData(
    query?: publicData.SbossQuery,
  ): Promise<ApiResponse<publicData.PublicSbossData>> {
    await simulateDelay(400);
    return {
      success: true,
      data: publicData.getSbossDataForFilters(query),
    };
  },

  async getAccessGateFormMetadata(): Promise<ApiResponse<typeof publicData.accessGateFormMetadata>> {
    await simulateDelay(200);
    return {
      success: true,
      data: publicData.accessGateFormMetadata,
    };
  },

  async submitAccessGate(
    submission: publicData.AccessGateSubmission,
  ): Promise<ApiResponse<publicData.AccessGateSubmissionResult>> {
    await simulateDelay(400);

    if (!submission.email || !submission.occupation || !submission.referral) {
      return {
        success: false,
        error: 'Missing required fields',
      };
    }

    const result = publicData.recordAccessGateSubmission(
      submission,
      new Date().toISOString(),
    );

    return {
      success: true,
      data: result,
      message: 'Access granted',
    };
  },

  // Analytics: record a Market Intelligence report-download event.
  async logReportDownload(
    event: publicData.ReportDownloadEvent = {},
  ): Promise<ApiResponse<publicData.ReportDownloadResult>> {
    await simulateDelay(150);

    const result = publicData.recordReportDownload(
      event,
      new Date().toISOString(),
    );

    return {
      success: true,
      data: result,
      message: 'Report download logged',
    };
  },
};

import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from '@/lib/base-api';

export interface Project {
  id: string;
  title: string;
  slug: string;
  project_type: string;
  listing_status: string;
  location_label: string;
  created_at: string;
  investor_count: number;
  total_invested: number;
}

export interface ProjectsListResponse {
  status_code: number;
  message: string;
  edges: Array<{
    node: string;
    data: Project;
  }>;
  page_info: {
    end_cursor: string | null;
    has_next_page: boolean;
  };
  total_count: number;
}

export interface ProjectsQueryParams {
  cursor?: string;
  take?: number;
}

export const projectsApi = createApi({
  reducerPath: 'projectsApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Projects'],
  endpoints: (builder) => ({
    getProjects: builder.query<
      {
        projects: Project[];
        pageInfo: any;
        totalCount: number;
      },
      ProjectsQueryParams
    >({
      query: ({ cursor, take = 20 }) => {
        const params = new URLSearchParams();
        if (cursor) params.append('cursor', cursor);
        if (take) params.append('take', take.toString());
        return `/super-admin/projects?${params.toString()}`;
      },
      transformResponse: (response: ProjectsListResponse) => ({
        projects: response.edges.map((edge) => edge.data),
        pageInfo: response.page_info,
        totalCount: response.total_count,
      }),
      providesTags: ['Projects'],
    }),
  }),
});

export const { useGetProjectsQuery } = projectsApi;

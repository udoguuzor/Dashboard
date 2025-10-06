// src/redux/reminderApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Reminder {
  _id: string;
  title: string;
  datetime: string;
  createdAt: string;
  lastSeen?: string;
}


export const reminderApi = createApi({
  reducerPath: "reminderApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api", // 👈 your backend base URL
  }),
  tagTypes: ["Reminders"],

  endpoints: (builder) => ({
    // GET /reminders
    getReminders: builder.query<Reminder[], void>({
      query: () => "/reminders",
      providesTags: ["Reminders"],
    }),

    // PUT /reminders/:id/seen
    markSeen: builder.mutation<void, string>({
      query: (id) => ({
        url: `/reminders/${id}/seen`,
        method: "PUT",
      }),
      invalidatesTags: ["Reminders"],
    }),

    // DELETE /reminders/:id
    deleteReminder: builder.mutation<void, string>({
      query: (id) => ({
        url: `/reminders/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Reminders"],
    }),

    // POST /reminders/reset
    resetSample: builder.mutation<void, void>({
      query: () => ({
        url: "/reminders/reset",
        method: "POST",
      }),
      invalidatesTags: ["Reminders"],
    }),
  }),
});

export const {
  useGetRemindersQuery,
  useMarkSeenMutation,
  useDeleteReminderMutation,
  useResetSampleMutation,
} = reminderApi;

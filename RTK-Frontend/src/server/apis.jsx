import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:3000" }),
    endpoints: (builder) => ({
        createUser: builder.mutation({
            query: (newData) => ({
                url: "/add",
                method: "POST",
                body: newData,
            }),
        }),
        getUser: builder.query({
            query: () => ({
                url: "/get",
                method: "GET",
            }),
        }),
        deleteUser: builder.mutation({
            query: (id) => ({
                url: `/delete`,
                method: "DELETE",
                params:{id:id},
            }),
        }),
        updateUser: builder.mutation({
            query: ({ id, updatedData }) => ({
                url: `/update/${id}`,
                method: "PUT",
                body: updatedData,
            }),
        }),

    }),
});

export const { useCreateUserMutation, useGetUserQuery, useDeleteUserMutation, useUpdateUserMutation } = api;

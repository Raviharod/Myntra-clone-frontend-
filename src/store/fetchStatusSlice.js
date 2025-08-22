import { createSlice } from "@reduxjs/toolkit";

const fetchingStatusSlice = createSlice({
  name: "fetchStatus",
  initialState: {
    fetchDone: false,
    currentlyFetching: false,
  },
  reducers: {
    markFetchDone: (state) => {
      // console.log("fetching done");
      state.fetchDone = true;
    },
    markFetchingStarted: (state) => {
      // console.log("fetching started");
      // console.log(state.currentlyFetching);
      state.currentlyFetching = true;
    },
    markFetchingFinished: (state) => {
      // console.log("fetching finished");
      state.currentlyFetching = false;
    },
  },
});

export const fetchingStatusActions = fetchingStatusSlice.actions;
export default fetchingStatusSlice;

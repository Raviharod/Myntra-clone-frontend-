import { configureStore } from "@reduxjs/toolkit";
import itemSlice from "./itemsSlice";
import fetchingStatusSlice from "./fetchStatusSlice";
import bagSlice from "./bagSlice";

const myntraStore = configureStore({
  reducer:
  {items: itemSlice.reducer,
   fetchStatus:fetchingStatusSlice.reducer,
   bag:bagSlice.reducer
  },
});

export default myntraStore;

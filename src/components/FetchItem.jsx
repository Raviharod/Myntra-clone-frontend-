import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { itemsActions } from "../store/itemsSlice";
import { fetchingStatusActions } from "../store/fetchStatusSlice";

function FetchItem() {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;
    const controller = new AbortController();
    const signal = controller.signal;

    dispatch(fetchingStatusActions.markFetchingStarted());
    fetch("https://myntra-clone-backend-rn6b.onrender.com", { signal })
      .then((res) => res.json())
      .then((item) => {
        dispatch(fetchingStatusActions.markFetchDone());
        dispatch(fetchingStatusActions.markFetchingFinished());
        dispatch(itemsActions.addInitialItems(item.items));
      });

    return () => {
      controller.abort(); // Cancel the fetch if component unmounts
      // console.log("Cleanup: fetch aborted");
    };
  }, [fetchStatus]);

  return (
    <>
      <div></div>
    </>
  );
}

export default FetchItem;

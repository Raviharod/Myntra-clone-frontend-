import BagSummary from "../components/BagSummary";
import BagItem from "../components/BagItem";
import { useSelector } from "react-redux";

const Bag = () => {
 const bag = useSelector((store) => store.bag);
  const items = useSelector(store=> store.items);
  // console.log(items);
  const finalItems = items.filter(item => {
    const itemIndex = bag.indexOf(item.id);
    return itemIndex >= 0;
  });
  console.log(finalItems);

  return (
    <>
      <main>
        <div className="bag-page">
          <div className="bag-items-container">
            {finalItems.map((item) => {
              return <BagItem item={item}></BagItem>;
            })}
          </div>
          <div className="bag-summary">
             return <BagSummary></BagSummary>
          </div>
        </div>
      </main>
    </>
  );
};

export default Bag;

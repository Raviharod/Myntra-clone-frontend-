import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";

function HomeItems({ item }) {
  const bag = useSelector((store) => store.bag);
  const elementFound = bag.indexOf(item.id) >= 0;
  // console.log(elementFound, item.id);
  const dispatch = useDispatch();

  function handleOnClick(id) {
    dispatch(bagActions.addToBag(id));
  }
  
  function handleOnRemove(){
  console.log("item removed",item.id);
    dispatch(bagActions.removeFromBag(item.id));
  }


  return (
    <>
      <div className="item-container">
        <img className="item-image" src={item.image} alt="item image" />
        <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
        </div>
        <div className="company-name">{item.company}</div>
        <div className="item-name">{item.item_name}</div>
        <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
        </div>

        {elementFound ? (
          <button type="button" class="btn btn-warning btn-add-bag" onClick={()=>{handleOnRemove()}}>
            Remove
          </button>
        ) : (
          <button
            type="button"
            class="btn btn-success btn-add-bag"
            onClick={() => {
              handleOnClick(item.id);
            }}
          >
            Add to Bag
          </button>
        )}
      </div>
    </>
  );
}

export default HomeItems;

import { useNavigate } from "react-router-dom";
import Subscription from "./Subscription";
import { useSubscription } from "../SubscriptionState";

export default function Payment() {
  const { subscription } = useSubscription();
  const navigate = useNavigate();

  return (
    <>
      <Subscription />
      {subscription && (
        <div className="row">
          <button type="button" className="primary" onClick={() => navigate("/result")}>
            Continue to your status
          </button>
        </div>
      )}
    </>
  );
}
import { DotLottiePlayer } from '@dotlottie/react-player';
import '@dotlottie/react-player/dist/index.css';
import './DeliveryWidget.css';

const DeliveryWidget = () => {
  return (
    <div className="delivery-widget">
      <div className="widget-header">
        <DotLottiePlayer
          src="https://lottie.host/96b5edc1-a42a-4c40-b1e2-a6e2f01912c2/2R0x49XZKb.lottie"
          autoplay
          loop
          style={{ width: '64px', height: '64px' }}
        />
        <div className="header-content">
          <div className="header-top-row">
            <div className="header-text">
              <h3>Estimated Date</h3>
              <p>November 28</p>
            </div>
            <span className="badge-free">Free Shipping</span>
          </div>
        </div>
      </div>

      <div className="info-list">
        <div className="info-row">
          <div className="icon-dot"></div>
          <div className="info-content">
            <h4>Delivery Time</h4>
            <p>Orders are usually delivered within 7 working days.</p>
          </div>
        </div>

        <div className="info-row">
          <div className="icon-dot"></div>
          <div className="info-content">
            <h4>Assembly</h4>
            <p>Products are sent unassembled. All necessary parts and assembly instructions are included in the package.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryWidget;

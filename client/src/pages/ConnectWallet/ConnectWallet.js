import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import globalContext from './../../context/global/globalContext';
import LoadingScreen from '../../components/loading/LoadingScreen';
import Button from '../../components/buttons/Button';
import './ConnectWallet.scss';

const ConnectWallet = () => {
  const { setWalletAddress } = useContext(globalContext);
  const navigate = useNavigate();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectWallet = async () => {
    if (typeof window === 'undefined' || !window.ethereum) {
      Swal.fire({
        icon: 'error',
        title: 'MetaMask not detected',
        text: 'Please install the MetaMask browser extension and try again.',
      });
      return;
    }

    try {
      setIsConnecting(true);

      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      const walletAddress = accounts && accounts[0];

      if (!walletAddress) {
        Swal.fire({
          icon: 'error',
          title: 'No wallet address found',
          text: 'We could not read your wallet address. Please try again.',
        });
        setIsConnecting(false);
        return;
      }

      setWalletAddress(walletAddress);

      const message = 'This is a test';

      const signature = await window.ethereum.request({
        method: 'personal_sign',
        params: [message, walletAddress],
      });

      // Log the signed hash / signature to the console as requested
      // eslint-disable-next-line no-console
      console.log('Signed message result:', {
        message,
        walletAddress,
        signature,
      });

      navigate('/home');
    } catch (error) {
      if (error && error.code === 4001) {
        // EIP-1193 user rejected request error
        Swal.fire({
          icon: 'info',
          title: 'Request cancelled',
          text: 'You cancelled the wallet connection or signing request.',
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Wallet error',
          text: 'Something went wrong while connecting to your wallet. Please try again.',
        });
        // eslint-disable-next-line no-console
        console.error('MetaMask error:', error);
      }
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <LoadingScreen>
      <div className="connect-wallet-area">
        <Button
          primary
          large
          onClick={handleConnectWallet}
          disabled={isConnecting}
        >
          {isConnecting ? 'Connecting…' : 'Connect Wallet'}
        </Button>
      </div>
    </LoadingScreen>
  );
};

export default ConnectWallet;

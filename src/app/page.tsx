"use client";

import { useGSAP } from '@gsap/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { http, createConfig, useConnect, WagmiProvider, useSendTransaction } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

const queryClient = new QueryClient();

export const config = createConfig({
  chains: [sepolia],
  connectors: [injected()],
  transports: {
    [sepolia.id]: http(),
  },
})

export default function Home() {

  const [ popup, setPopup ] = useState<boolean>(false);

  useEffect(() => {
    if(popup) {
      
    }
  })


  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <div className='w-full min-h-screen flex justify-center items-center'>
          <div className='flex flex-col gap-2'>
            {popup && (
              <div className='absolute top-4/10 left-1/2 -translate-1/2'>
                <WalletConnector setPopup={setPopup} />
              </div>
            )}
            <button 
            onClick={() => setPopup(true)}
            className="bg-purple-700 text-white text-xl font-semibold rounded-lg px-3 py-2">Connect Wallet</button>
            <div>
              <TransferEth />
            </div>
          </div>
        </div>
      </QueryClientProvider>
    </WagmiProvider>
  );
}

export function WalletConnector({setPopup}: {setPopup: (value: boolean) => void}) {

  const { connectors, connect } = useConnect({});

  useGSAP(() => {
    gsap.from('#wallets', { y: 50, opacity: 0, duration: 0.5, ease: 'power2.out' });
  })

  return (
    <div id='wallets' className='flex gap-1 bg-gray-300 shadow-2xl shadow-gray-400 p-2 rounded-lg'>
      {connectors.map((connector) => (
        <button key={connector.uid} onClick={() => {connect({ connector }); setPopup(false)}} className='bg-gray-400 text-white px-3 py-2 rounded-lg'>{connector.name}</button>
      ))}
    </div>
  )
}


export function TransferEth() {

  const { data, sendTransaction } = useSendTransaction()
  const addressRef = useRef<HTMLInputElement | null>(null);

  const sendETH = () => {
    console.log(addressRef?.current?.value)
    sendTransaction({
      to: addressRef?.current?.value ?? "",
      value: BigInt(100000000000000000)
    })
  }

  return (
    <div className='flex flex-col gap-2'>
      <label htmlFor="address">Address</label>
      <input ref={addressRef} className='w-96 h-10 bg-gray-300 rounded-lg px-2' type="text" id='address' />
      <button
      onClick={sendETH}
      className='bg-purple-700 text-white text-xl font-semibold rounded-lg px-3 py-2'>Send 0.1ETH</button>
    </div>
  )
}

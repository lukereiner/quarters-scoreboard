import React from 'react'
import Link from 'next/link'

const Game = async () => {
  let data = [];

  try {
    const response = await fetch('http://localhost:3000/api/db');
    data = await response.json();
  } catch (error) {
    console.error('Error fetching data:', error);
  };

  return (
    <>
      <div>This is the game page where a user will input data for their hand</div>
      <Link href="/" className='border border-2'>
        Go back to home
      </Link>
      <div>{JSON.stringify(data)}</div>
    </>
  )
}

export default Game
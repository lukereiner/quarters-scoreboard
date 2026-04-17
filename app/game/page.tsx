"use client"

import { useState } from 'react'
import Link from 'next/link'
import { Checkbox } from '@/components/ui/checkbox'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { CheckedState } from '@radix-ui/react-checkbox'

const Game = () => {

  const [checked, setChecked] = useState(false);

  const handleCheckedChange = (checkedState: CheckedState) => {
  // Convert CheckedState to boolean
  if (checkedState === 'indeterminate') {
    setChecked(false);
  } else {
    setChecked(checkedState);
  }
};

  return (
    <>
      <div id='outer-card' className='flex flex-col items-center'>
        <h1>Player Hand</h1>
        <NativeSelect>
          <NativeSelectOption value=''>Select Game</NativeSelectOption>
          <NativeSelectOption value='cathy-game-1'>Cathys 4.3.26</NativeSelectOption>
        </NativeSelect>
        <div id='inner-card' className='rounded-2xl border border-gray-800 p-6 flex flex-col gap-4 items-center'>
          <div>Round #</div>
          <div>Points</div>
          <input type="number" className='text-5xl text-center w-3xs p-4 border-2 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none'/>
          <Checkbox checked={checked} onCheckedChange={handleCheckedChange}/>
        </div>
      </div>

    <div>{String(checked)}</div>

      <Link href="/" className='border border-2'>
        Go back to home
      </Link>
    </>
  )
}

export default Game
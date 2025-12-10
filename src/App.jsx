import { useState, useCallback,useEffect,useRef } from 'react'


function App() {
  const [length, setLength] = useState(8)
  const [num, setNum] = useState(false)
  const [char, setChar] = useState(false)
  const [pass, setPass] = useState("")
  //useref hook
  const passref=useRef(null)
  const passgenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (num) {
      str += "0123456789"
    }
    if (char) {
      str += "!@#$%^&*-_+=[]{}~`"
    }
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)//here char will print the random index value of this str mentioned above
      pass += str.charAt(char)
      1
    }
    setPass(pass)

  }, [length, num, char, setPass])
  useEffect(()=>{passgenerator()

  },[length,num,char,passgenerator])
  const copypassclipboard=useCallback(()=>{
    passref.current?.select()
    // passref.current?.setSelectionRange(0,2)
    window.navigator.clipboard.writeText(pass)
  },[pass])


  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 my-8 py-2 text-orange-500 bg-gray-800 '>
        <h1 className='text-white text-center my-3'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4'>
          <input type="text" value={pass} className='outline-none w-full py-1 px-3 bg-white bottom-12' placeholder='password' readOnly
          ref={passref}
          />
          <button className='outline-none bg-blue-700 text-white px-3 py-1 hover:bg-blue-300' onClick={copypassclipboard}>copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input
              type='range'
              min={6}
              max={100}
              value={length} className='cursor-pointer'
              onChange={(e) => { setLength(e.target.value) }} />
            <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-3'>
            <input
              type='checkbox'
              defaultChecked={num}
              id='number input'
              onChange={() => { setNum((prev) => !prev) }}
            /><label>Number</label>
            <input
              type='checkbox'
              defaultChecked={char}
              id='character input'
              onChange={() => { setChar((prev) => !prev) }}
            /><label>character</label>

          </div>
        </div>
      </div>
    </>
  )
}

export default App

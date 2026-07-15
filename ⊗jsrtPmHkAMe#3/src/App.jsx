import React, {useState, useMemo} from 'react';
import Text from './Text';

function App() {
  const [name, setName] = useState('');

   return <>
     <div>
        <label>
           name:
           <input value={name} onChange={event => setName(event.target.value)}/>
        </label>
        <Text/>
     </div>
   </>;
}

export default App;
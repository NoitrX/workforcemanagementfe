
import { BlinkBlur } from 'react-loading-indicators';

interface LoaderProps {
  text: string;
}

export default function Loader({ text }: LoaderProps) {
  return (
    <div className='
      fixed      inset-0 z-50                  
      flex       items-center justify-center  
      bg-white/30           
      backdrop-blur-sm                        
    '>
      <BlinkBlur 
        color='#03f0fc' 
        size='large' 
        text={text} 
        textColor='#03f0fc' 
      />
    </div>
  );
}

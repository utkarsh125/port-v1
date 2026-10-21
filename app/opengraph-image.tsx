import {ImageResponse} from 'next/og';
export const alt='Utkarsh Pandey — Software, security, and things for the web.';
export const size={width:1200,height:630};
export const contentType='image/png';
export default function Image(){return new ImageResponse(<div style={{background:'#000',color:'#eeece8',width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'center',padding:'100px',fontFamily:'SF Pro Web, sans-serif'}}><div style={{fontSize:24,color:'#999',display:'flex',marginBottom:32}}>utkarshpandey.in</div><div style={{fontSize:62,letterSpacing:-2,display:'flex'}}>Utkarsh Pandey</div><div style={{fontSize:28,color:'#aaa',display:'flex',marginTop:24}}>Software, security, and things for the web.</div></div>,size);}

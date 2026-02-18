import {Metadata} from "next";
export const metadata:Metadata={
    title:{
       template:"VibeCode-Editor" ,
       default:"Code Editor For VibeCoders-VibeCode",

    },
};



export default function HomeLayout({
    children
}:{
    children:React.ReactNode
}) {
    return(
        <> 
        <Header/>
        {
            /*header*/
        }
        {/* Background effect and grid*/}
        {/*main*/}
        {/*footer*/}
        <Footer/>
        </>
    )
}
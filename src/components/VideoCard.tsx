export function VideoCard (props:any) {
    return <div className="p-2.5">
        <img src={props.thumb} className="rounded-xl" />
        <div className="grid grid-cols-12 pt-2">
            <div>
                <div className="col-span-1">
                    <img className="rounded-full w-17 h-17" 
                    src={props.channel} alt="" />
                </div>
            </div>
            <div className="col-span-11 pl-2.5">
                <div >
                    {props.title}
                </div>
                <div className="text-gray-300 text-base" >
                    {props.author} 
                </div>
                <div className="text-gray-300 text-base">
                    {props.views} | {props.timestamp} 
                </div>
            </div>
            
        </div>
     </div>
}
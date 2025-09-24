export default function Files({files}){
    return(
        <div className='files-container flex gap-3.5'>
            {files.forEach((file)=>{
                <h1>{file.fileName}</h1>
            })}
        </div>
    )
}
import { useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";

import UploadCard from "../components/upload/UploadCard";
import UploadZone from "../components/upload/UploadZone";
import UploadStatus from "../components/upload/UploadStatus";

import api from "../services/api";

export default function UploadPage() {

    const [file,setFile]=useState(null);

    const [uploading,setUploading]=useState(false);

    async function uploadFile(){

        if(!file){

            alert("Choose CSV");

            return;

        }

        const formData=new FormData();

        formData.append("file",file);

        setUploading(true);

        try{

            await api.post("/upload",formData,{
                headers:{
                    "Content-Type":"multipart/form-data"
                }
            });

            alert("Dataset Uploaded Successfully");

        }

        catch(err){

            console.log(err);

            alert("Upload Failed");

        }

        finally{

            setUploading(false);

        }

    }

    return(

<div className="flex bg-slate-950">

<Sidebar/>

<div className="flex-1">

<Header/>

<main className="p-8">

<h1 className="text-4xl font-bold text-white">

Upload Sales Dataset

</h1>

<p className="text-slate-400 mt-2">

Upload pharmaceutical sales CSV.

</p>

<div className="mt-8 max-w-4xl">

<UploadCard>

<UploadZone
file={file}
setFile={setFile}
/>

<UploadStatus
uploading={uploading}
/>

<button
onClick={uploadFile}
className="mt-8 bg-blue-600 px-8 py-3 rounded-xl text-white hover:bg-blue-700 transition"
>

Upload Dataset

</button>

</UploadCard>

</div>

</main>

</div>

</div>

);

}
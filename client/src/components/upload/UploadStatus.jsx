export default function UploadStatus({ uploading }) {

    if (!uploading) return null;

    return (

        <div className="mt-6">

            <div className="h-3 bg-slate-700 rounded-full">

                <div className="h-3 w-full bg-blue-600 rounded-full animate-pulse"/>

            </div>

            <p className="mt-3 text-blue-400">
                Uploading...
            </p>

        </div>

    );
}
"use client"

export default function Error({error, reset}:any) {
    const {message} = error

    return (
        <div>
            <div>Error: {message}</div>
        </div>
    )
}
import React, { useEffect } from "react"


export const useFetch = (url) => {
    const [data, setData] = React.useState(null)
    const [loading, setLoading] = React.useState(true)
    const [error, setError] = React.useState(null)


    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true)
                setError(null)

                const response = await fetch(url)

                if (!response.ok) {
                    throw new Error(`Error: ${response.status}`)
                }   


            const result = await response.json()
                    setData(result)
                } catch (err) {
                    setError(err.message)
                } finally {
                    setLoading(false)
                }
        }

        fetchData()
    }, [url])

    return { data, loading, error }
}
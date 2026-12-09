import { Link, useParams } from 'react-router-dom'

export default function ItemDetailsPage() {
    const { type, id } = useParams()

    return (
        <>
            <h1>Title details</h1>
            <p>Type {type} · ID {id}</p>
            <Link to="/">Back to catalog</Link>
        </>
    )
}
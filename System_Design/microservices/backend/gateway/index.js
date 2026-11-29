import 'dotenv/config'
import express from 'express'
import proxy from 'express-http-proxy'

const app = express()
const PORT = process.env.PORT || 5000
const INTERNAL_LB = process.env.INTERNAL_LB_URL

app.use('/api/auth', proxy(INTERNAL_LB, {
    proxyReqPathResolver: (req) => (
        `/auth/${req.url}`
    )
}))

app.use('/api/order', proxy(INTERNAL_LB, {
    proxyReqPathResolver: (req) => (
        `/order/${req.url}`
    )
}))

app.use('/api/product', proxy(INTERNAL_LB, {
    proxyReqPathResolver: (req) => (
        `/product/${req.url}`
    )
}))

app.use('/api', (req, res) => {
    return res.status(200).json({
        message: `Hello from  API Gateway ${process.env.GATEWAY_NAME}`
    })
})

app.listen(PORT, () => {
    console.log(`Server is listening at ${PORT}`)
})

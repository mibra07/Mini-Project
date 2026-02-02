// Products Page
// pages/Products.jsx

import { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Button, Card, CardContent } from '@mui/material';

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    api
      .get('/products', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      })
      .then((res) => setProducts(res.data.products));
  }, []);

  return products.map((p) => (
    <Card key={p._id} sx={{ m: 2 }}>
      <CardContent>
        {p.name} – ${p.price}
      </CardContent>
    </Card>
  ));
}

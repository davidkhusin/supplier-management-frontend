import { request } from '@umijs/max';

export async function getSuppliers() {
  return request('/api/v1/suppliers');
}

export async function getSupplier(id: number) {
  return request(`/api/v1/suppliers/${id}`);
}

export async function createSupplier(data: {
  supplier_name: string;
  nick_name: string;
}) {
  return request('/api/v1/suppliers', {
    method: 'POST',
    data,
  });
}
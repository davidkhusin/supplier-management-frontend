import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Descriptions, Tag } from 'antd';
import { useEffect, useState } from 'react';
import { getSuppliers } from '@/services/supplier';

export default () => {
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    try {
      setLoading(true);

      const res = await getSuppliers();

      console.log('SUPPLIERS:', res);

      setSuppliers(res.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageContainer title="Supplier List">
      <ProTable
        rowKey="ID"
        loading={loading}
        search={false}
        pagination={{
          pageSize: 10,
        }}
        columns={[
          {
            title: 'ID',
            dataIndex: 'ID',
            width: 80,
          },
          {
            title: 'Supplier Name',
            dataIndex: 'SupplierName',
          },
          {
            title: 'Nick Name',
            dataIndex: 'NickName',
            render: (_, record: any) => record.NickName || '-',
          },
          {
            title: 'Status',
            dataIndex: 'Status',
            render: (_, record: any) => {
              if (record.Status === 'ACTIVE') {
                return <Tag color="success">🟢 Active</Tag>;
              }

              return <Tag color="default">⚪ Inactive</Tag>;
            },
          },
          {
            title: 'Created At',
            dataIndex: 'CreatedAt',
            valueType: 'dateTime',
          },
        ]}
        dataSource={suppliers}
        expandable={{
          expandedRowRender: (record: any) => (
            <Descriptions bordered size="small" column={2}>
              <Descriptions.Item label="ID">{record.ID}</Descriptions.Item>

              <Descriptions.Item label="Status">
                {record.Status === 'ACTIVE' ? (
                  <Tag color="success">🟢 Active</Tag>
                ) : (
                  <Tag color="default">⚪ Inactive</Tag>
                )}
              </Descriptions.Item>

              <Descriptions.Item label="Supplier Name">
                {record.SupplierName}
              </Descriptions.Item>

              <Descriptions.Item label="Nick Name">
                {record.NickName || '-'}
              </Descriptions.Item>

              <Descriptions.Item label="Logo URL" span={2}>
                {record.LogoURL || '-'}
              </Descriptions.Item>

              <Descriptions.Item label="Created At">
                {new Date(record.CreatedAt).toLocaleString()}
              </Descriptions.Item>

              <Descriptions.Item label="Updated At">
                {new Date(record.UpdatedAt).toLocaleString()}
              </Descriptions.Item>
            </Descriptions>
          ),
        }}
      />
    </PageContainer>
  );
};

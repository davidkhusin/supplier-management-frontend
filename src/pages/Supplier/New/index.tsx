import {
  PageContainer,
  ProCard,
  ProForm,
  ProFormText,
} from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { message } from 'antd';
import { createSupplier } from '@/services/supplier';

export default () => {
  const handleSubmit = async (values: any) => {
    try {
      await createSupplier({
        supplier_name: values.supplier_name,
        nick_name: values.nick_name,
      });

      message.success('Supplier created successfully');

      history.push('/supplier/list');
    } catch (error) {
      console.error(error);
      message.error('Failed to create supplier');
    }
  };

  return (
    <PageContainer title="New Supplier">
      <ProCard>
        <ProForm
          onFinish={handleSubmit}
          submitter={{
            searchConfig: {
              submitText: 'Save Supplier',
            },
          }}
        >
          <ProFormText
            name="supplier_name"
            label="Supplier Name"
            placeholder="PT Setroom Indonesia"
            rules={[
              {
                required: true,
                message: 'Supplier Name is required',
              },
            ]}
          />

          <ProFormText
            name="nick_name"
            label="Nick Name"
            placeholder="Setroom"
          />
        </ProForm>
      </ProCard>
    </PageContainer>
  );
};

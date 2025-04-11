'use client';

import React, { useState } from 'react';
import CreateClientForm from '@/components/Admin/CreateClientForm';


const RegisterPage = () => {
  const [clientId, setClientId] = useState<string | null>(null);

  return (
    <div className="flex flex-col md:flex-row justify-center items-start gap-6 p-6">
      <CreateClientForm onClientCreated={setClientId} />

    </div>
  );
};

export default RegisterPage;

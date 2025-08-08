import { Metadata } from 'next';
import React from 'react';
import CreateProblemContainer from './CreateProblemContainer';

export const metadata: Metadata = {
  title: "Create Problem",
};

const CreateProblemPage = () => {
    return (
        <div>
            <CreateProblemContainer />
        </div>
    );
};

export default CreateProblemPage;
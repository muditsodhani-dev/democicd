#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { DemocicdpipelineStack } from '../lib/democicdpipeline-stack';

const app = new cdk.App();
new DemocicdpipelineStack(app, 'DemocicdpipelineStack', {
  env:{account:'015556801750',region:'us-east-1'}

});

'use strict';

module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/case-studies',
      handler: 'api::case-study.case-study.find',
      config: { auth: false, policies: [] },
    },
    {
      method: 'GET',
      path: '/case-studies/:documentId',
      handler: 'api::case-study.case-study.findOne',
      config: { auth: false, policies: [] },
    },
    {
      // Requires authenticated user — configure roles in Strapi Admin → Settings → Roles
      method: 'POST',
      path: '/case-studies',
      handler: 'api::case-study.case-study.create',
      config: { policies: [] },
    },
    {
      method: 'PUT',
      path: '/case-studies/:documentId',
      handler: 'api::case-study.case-study.update',
      config: { policies: [] },
    },
    {
      method: 'DELETE',
      path: '/case-studies/:documentId',
      handler: 'api::case-study.case-study.delete',
      config: { policies: [] },
    },
  ],
};

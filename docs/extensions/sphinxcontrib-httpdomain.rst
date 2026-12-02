sphinxcontrib-httpdomain
========================

Sphinx domain for documenting HTTP APIs (RESTful services, webhooks, etc.).

- **Documentation**: https://sphinxcontrib-httpdomain.readthedocs.io/
- **Source Code**: https://github.com/sphinx-contrib/httpdomain

Example
-------

.. http:get:: /users/(int:user_id)/posts/(tag)

   The posts tagged with `tag` that the user (`user_id`) wrote.

   **Example request**:

   .. sourcecode:: http

      GET /users/123/posts/web HTTP/1.1
      Host: example.com
      Accept: application/json

   **Example response**:

   .. sourcecode:: http

      HTTP/1.1 200 OK
      Vary: Accept
      Content-Type: application/json

      [
        {
          "post_id": 12345,
          "author_id": 123,
          "tags": ["server", "web"],
          "subject": "I tried Nginx"
        }
      ]

   :query sort: one of ``hit``, ``created-at``
   :query offset: offset number. default is 0
   :query limit: limit number. default is 30
   :reqheader Accept: the response content type depends on
                      :mailheader:`Accept` header
   :reqheader Authorization: optional OAuth token to authenticate
   :resheader Content-Type: this depends on :mailheader:`Accept`
                            header of request
   :statuscode 200: no error
   :statuscode 404: there's no user

.. http:post:: /users/(int:user_id)/posts

   Create a new post for the user.

   :<json string subject: the post subject
   :<json string body: the post body
   :<json array tags: list of tags
   :>json int post_id: the id of the created post
   :statuscode 201: post created
   :statuscode 400: invalid payload

.. http:put:: /posts/(int:post_id)

   Replace an existing post.

   :statuscode 200: post updated

.. http:patch:: /posts/(int:post_id)

   Partially update an existing post.

   :statuscode 200: post updated

.. http:delete:: /posts/(int:post_id)

   Delete a post.

   :statuscode 204: post deleted

.. http:head:: /posts

   Same as listing posts, without the response body.

.. http:options:: /posts

   List the methods allowed on the posts collection.

Cross-references are supported too: :http:get:`/users/(int:user_id)/posts/(tag)`
and :http:statuscode:`404`.

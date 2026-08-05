export const UserSchema = {

    type: "object",

    properties: {

        responseCode: {

            type: ["number", "string"]

        },

        message: {

            type: "string"

        }

    },

    required: [

        "responseCode",

        "message"

    ]

};
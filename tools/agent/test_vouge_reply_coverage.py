import sqlite3
import unittest
from unittest.mock import Mock

import vouge_replies as replies
from test_vouge_threads import CHANNEL, ISSUE, PARENT, USERS, message, page


class ReplyCoverageTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.alias = "1700000000.000002"
        self.scopes = [(CHANNEL, PARENT), (CHANNEL, self.alias)]

    def scan(self, root, response, now):
        return replies.scan(self.db, ISSUE, CHANNEL, root, "synthetic-reader", USERS,
                            fetch=Mock(return_value=response), now=now)

    def pending(self):
        return [row["text"] for row in replies.pending(self.db, ISSUE, self.scopes)]

    def test_failed_later_page_withholds_both_threads_until_final_page(self):
        first = message("1700000100.000001", USERS["amir"], "Use the draft.")
        other = message("1700000100.000002", USERS["amir"], "Check the asset.", thread_ts=self.alias)
        last = message("1700000100.000003", USERS["farid"], "Stop. The draft is superseded.")
        self.assertTrue(self.scan(self.alias, page(other), 100))
        self.assertFalse(self.scan(PARENT, page(first, cursor="next"), 100))
        self.assertFalse(self.scan(PARENT, {"ok": False, "error": "internal_error"}, 101))
        self.assertEqual(self.pending(), [])
        fetch = Mock(return_value=page(last))
        self.assertTrue(replies.scan(self.db, ISSUE, CHANNEL, PARENT, "synthetic-reader",
                                     USERS, fetch=fetch, now=162))
        self.assertEqual(fetch.call_args.args[1]["cursor"], "next")
        self.assertEqual(self.pending(), [first["text"], other["text"], last["text"]])

    def test_only_confirmed_missing_alias_can_be_ignored(self):
        answer = message("1700000100.000001", USERS["amir"], "Use the final asset.")
        self.assertTrue(self.scan(PARENT, page(answer), 100))
        self.assertFalse(self.scan(self.alias, {"ok": False, "error": "missing_scope"}, 100))
        self.assertEqual(self.pending(), [])
        self.assertFalse(self.scan(self.alias, {"ok": False, "error": "thread_not_found"}, 3701))
        self.assertEqual(self.pending(), [answer["text"]])
        self.assertFalse(replies.covered(self.db, ISSUE, self.scopes))

    def test_deleted_alias_with_pending_partial_history_requires_reconciliation(self):
        partial = message("1700000100.000001", USERS["amir"], "Use the draft.", thread_ts=self.alias)
        other = message("1700000100.000002", USERS["farid"], "Review the alternative.")
        self.assertTrue(self.scan(PARENT, page(other), 100))
        self.assertFalse(self.scan(self.alias, page(partial, cursor="next"), 100))
        self.assertFalse(self.scan(self.alias, {"ok": False, "error": "thread_not_found"}, 101))
        self.assertEqual(self.pending(), [])


if __name__ == "__main__":
    unittest.main()
